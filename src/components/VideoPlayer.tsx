import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import {
  AlertCircle,
  ExternalLink,
  HardDrive,
  Loader2,
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  RotateCcw,
  RotateCw,
  VideoOff,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { VideoSource } from '../types/content';
import { formatClock, formatDuration, toPersianDigits } from '../utils/format';
import {
  clearWatchPosition,
  readWatchPositions,
  saveWatchPosition,
  sessionKey,
} from '../utils/storage';
import { driveFileId, drivePreviewUrl, driveViewUrl, youtubeEmbedUrl } from '../utils/video';

const PLAYBACK_RATES: number[] = [1, 1.25, 1.5, 2];
const SKIP_SECONDS = 10;

function formatRate(rate: number): string {
  if (rate === 1) return '۱×';
  return `${toPersianDigits(rate).replace('.', '٫')}×`;
}

/**
 * Resolve how a source should actually be played. A Google Drive link pasted
 * as a plain file source is automatically routed to the Drive embed.
 */
function mediaKind(video?: VideoSource): 'none' | 'file' | 'gdrive' | 'youtube' {
  if (!video) return 'none';
  if (
    video.type === 'file' &&
    /(?:drive|docs)\.google\.com|drive\.usercontent\.google\.com|googleusercontent\.com/i.test(
      video.url
    )
  ) {
    return 'gdrive';
  }
  return video.type;
}

export function VideoPlayer({
  video,
  title,
  classId,
  sessionId,
  durationSeconds,
  videoRef,
  initialTime,
  onTimeUpdate,
  onEnded,
}: {
  video?: VideoSource;
  title: string;
  classId: string;
  sessionId: string;
  durationSeconds: number;
  videoRef: RefObject<HTMLVideoElement>;
  initialTime?: number;
  onTimeUpdate: (time: number) => void;
  onEnded: () => void;
}) {
  const kind = mediaKind(video);
  const watchKey = sessionKey(classId, sessionId);

  const [started, setStarted] = useState(false);
  const [resumeFrom, setResumeFrom] = useState(0);
  const [mediaDuration, setMediaDuration] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [bufferedEnd, setBufferedEnd] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [rate, setRate] = useState(1);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);

  const frameRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);
  const lastSaveRef = useRef(0);
  const lastKnownRef = useRef<{ time: number; duration: number } | null>(null);

  const displayDuration = mediaDuration && mediaDuration > 0 ? mediaDuration : durationSeconds;
  const safeDuration = displayDuration > 0 ? displayDuration : 0;

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHide = useCallback(() => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (!playingRef.current) return;
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null;
      if (playingRef.current) setControlsVisible(false);
    }, 2800);
  }, []);

  const handleActivity = useCallback(() => {
    setControlsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  // Start fresh whenever the source or the session changes.
  useEffect(() => {
    setStarted(false);
    setResumeFrom(0);
    setMediaDuration(null);
    setCurrentTime(0);
    setBufferedEnd(0);
    setPlaying(false);
    setWaiting(false);
    setFailed(false);
    setControlsVisible(true);
    playingRef.current = false;
    lastSaveRef.current = 0;
    lastKnownRef.current = null;
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, [video?.url, watchKey]);

  // Deep links such as ?t=430 should jump to the requested moment.
  useEffect(() => {
    if (kind !== 'file' || initialTime === undefined) return;
    const element = videoRef.current;
    if (!element) return;
    const apply = () => {
      try {
        element.currentTime = initialTime;
      } catch {
        // metadata may not be ready yet
      }
      setCurrentTime(initialTime);
      onTimeUpdate(initialTime);
    };
    if (element.readyState >= 1) {
      apply();
      return;
    }
    element.addEventListener('loadedmetadata', apply, { once: true });
    return () => element.removeEventListener('loadedmetadata', apply);
  }, [initialTime, kind, onTimeUpdate, sessionId, videoRef]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(
    () => () => {
      if (hideTimerRef.current) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    },
    []
  );

  const persistPosition = (force = false) => {
    const element = videoRef.current;
    const known = lastKnownRef.current;
    if (!element && !known) return;
    const now = Date.now();
    const current = element ? element.currentTime : known!.time;
    if (!Number.isFinite(current) || current < 1) return;
    const duration =
      element && Number.isFinite(element.duration) && element.duration > 0
        ? element.duration
        : (known?.duration ?? durationSeconds);
    lastKnownRef.current = { time: current, duration };
    if (!force && now - lastSaveRef.current < 1500) return;
    // Near the end the watch position is no longer useful; onEnded clears it.
    if (duration > 0 && duration - current <= 2) return;
    saveWatchPosition(watchKey, current, duration);
    lastSaveRef.current = now;
  };

  // Flush the exact watch position when the page is hidden, reloaded, or the
  // player unmounts (for example when moving to another session).
  useEffect(() => {
    if (kind !== 'file') return;
    const flush = () => persistPosition(true);
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    window.addEventListener('pagehide', flush);
    window.addEventListener('beforeunload', flush);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', flush);
      window.removeEventListener('beforeunload', flush);
      document.removeEventListener('visibilitychange', handleVisibility);
      flush();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [durationSeconds, kind, video?.url, watchKey]);

  if (!video) {
    return (
      <div className="video-placeholder">
        <span className="video-placeholder-icon">
          <VideoOff className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="max-w-lg text-[15px] font-bold leading-8 text-[var(--ink)]">
          از جلسه‌های بعدی ضبط می‌شود و قرار داده می‌شود
        </p>
        <p className="max-w-md text-[12.5px] leading-7 text-[var(--muted)]">
          ویدیوی این جلسه هنوز آماده نیست؛ همین‌که ضبط شد در همین بخش قرار می‌گیرد. متن، نکات
          استاد، تمرین‌ها و جزوهٔ جلسه از همین حالا در دسترس است.
        </p>
        <span className="chip chip-amber">از جلسه‌های بعدی</span>
      </div>
    );
  }

  if (kind === 'gdrive') {
    const fileId = driveFileId(video.url);
    const viewUrl = driveViewUrl(video.url);
    if (!fileId) {
      return (
        <div className="video-placeholder">
          <span className="video-placeholder-icon">
            <VideoOff className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="max-w-lg text-[15px] font-bold leading-8 text-[var(--ink)]">
            لینک ویدیوی این جلسه معتبر نیست
          </p>
          <p className="max-w-md text-[12.5px] leading-7 text-[var(--muted)]">
            لینک اشتراک‌گذاری گوگل‌درایو را بررسی کن؛ باید لینک فایل ویدیو باشد تا این‌جا پخش شود.
          </p>
        </div>
      );
    }
    return (
      <div className="video-shell">
        <div className="video-frame video-frame-embed">
          <iframe
            src={drivePreviewUrl(video.url)}
            title={title}
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="video-embed-footer">
          <span className="video-embed-source">
            <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
            پخش از گوگل‌درایو
          </span>
          <a
            href={viewUrl}
            target="_blank"
            rel="noreferrer"
            className="video-embed-link"
            aria-label="باز کردن ویدیو در گوگل‌درایو"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            باز کردن در گوگل‌درایو
          </a>
        </div>
      </div>
    );
  }

  if (kind === 'youtube') {
    return (
      <div className="video-shell">
        <div className="video-frame video-frame-embed">
          <iframe
            src={youtubeEmbedUrl(video.url)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        <div className="video-embed-footer">
          <span className="video-embed-source">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            پخش از یوتیوب
          </span>
          <a
            href={video.url}
            target="_blank"
            rel="noreferrer"
            className="video-embed-link"
            aria-label="باز کردن ویدیو در یوتیوب"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            باز کردن در یوتیوب
          </a>
        </div>
      </div>
    );
  }

  const syncBuffered = (element: HTMLVideoElement) => {
    try {
      const ranges = element.buffered;
      if (ranges.length > 0) setBufferedEnd(ranges.end(ranges.length - 1));
    } catch {
      // ignore buffered range errors
    }
  };

  const applyPlaybackPrefs = (element: HTMLVideoElement) => {
    element.playbackRate = rate;
    element.volume = volume;
    element.muted = muted;
  };

  const handleLoadedMetadata = () => {
    const element = videoRef.current;
    if (!element) return;
    const duration =
      Number.isFinite(element.duration) && element.duration > 0
        ? element.duration
        : durationSeconds;
    if (Number.isFinite(element.duration) && element.duration > 0) {
      setMediaDuration(element.duration);
    }
    applyPlaybackPrefs(element);

    if (initialTime !== undefined && initialTime > 0) {
      const target = Math.min(initialTime, Math.max(0, duration - 1));
      try {
        element.currentTime = target;
      } catch {
        // ignore seek failures before metadata is loaded
      }
      setCurrentTime(target);
      setResumeFrom(0);
      onTimeUpdate(target);
      return;
    }

    const saved = readWatchPositions()[watchKey];
    if (saved && saved.time > 2 && saved.time < duration - 12) {
      try {
        element.currentTime = saved.time;
      } catch {
        // ignore seek failures
      }
      setCurrentTime(saved.time);
      setResumeFrom(saved.time);
      onTimeUpdate(saved.time);
      return;
    }

    if (saved) clearWatchPosition(watchKey);
    setCurrentTime(0);
    setResumeFrom(0);
    onTimeUpdate(0);
  };

  const handleStart = (fromBeginning: boolean) => {
    const element = videoRef.current;
    setStarted(true);
    setFailed(false);
    if (!element) return;
    if (fromBeginning) {
      clearWatchPosition(watchKey);
      try {
        element.currentTime = 0;
      } catch {
        // ignore
      }
      setResumeFrom(0);
      setCurrentTime(0);
      onTimeUpdate(0);
    } else {
      if (element.ended) {
        try {
          element.currentTime = 0;
        } catch {
          // ignore
        }
      } else if (resumeFrom > 0) {
        try {
          element.currentTime = resumeFrom;
        } catch {
          // ignore
        }
      }
    }
    void element.play().catch(() => undefined);
  };

  const togglePlay = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.paused || element.ended) {
      if (!started) {
        handleStart(false);
        return;
      }
      void element.play().catch(() => undefined);
    } else {
      element.pause();
    }
  };

  const seekTo = (value: number) => {
    const element = videoRef.current;
    if (!element) return;
    const duration = safeDuration > 0 ? safeDuration : Number.isFinite(element.duration) ? element.duration : 0;
    const target = Math.max(0, Math.min(Number.isFinite(value) ? value : 0, duration > 0 ? duration : 0));
    try {
      element.currentTime = target;
    } catch {
      // ignore seek failures
    }
    setCurrentTime(target);
    onTimeUpdate(target);
  };

  const nudge = (delta: number) => {
    const element = videoRef.current;
    if (!element) return;
    seekTo(element.currentTime + delta);
  };

  const changeVolume = (value: number) => {
    const element = videoRef.current;
    if (!element) return;
    const next = Math.max(0, Math.min(1, value));
    element.volume = next;
    element.muted = next === 0;
  };

  const toggleMute = () => {
    const element = videoRef.current;
    if (!element) return;
    if (element.muted || element.volume === 0) {
      element.muted = false;
      if (element.volume === 0) element.volume = 0.6;
    } else {
      element.muted = true;
    }
  };

  const cycleRate = () => {
    const index = PLAYBACK_RATES.indexOf(rate);
    const next = PLAYBACK_RATES[(index + 1) % PLAYBACK_RATES.length];
    setRate(next);
    if (videoRef.current) videoRef.current.playbackRate = next;
  };

  const toggleFullscreen = () => {
    const frame = frameRef.current;
    if (!frame) return;
    if (document.fullscreenElement) {
      if (document.exitFullscreen) void document.exitFullscreen().catch(() => undefined);
      return;
    }
    if (frame.requestFullscreen) {
      void frame.requestFullscreen().catch(() => undefined);
      return;
    }
    const webkitVideo = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (webkitVideo?.webkitEnterFullscreen) {
      try {
        webkitVideo.webkitEnterFullscreen();
      } catch {
        // ignore
      }
    }
  };

  const pipSupported =
    typeof document !== 'undefined' &&
    'pictureInPictureEnabled' in document &&
    document.pictureInPictureEnabled &&
    typeof HTMLVideoElement !== 'undefined' &&
    'requestPictureInPicture' in HTMLVideoElement.prototype;

  const togglePip = () => {
    const element = videoRef.current;
    if (!element) return;
    void (async () => {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await element.requestPictureInPicture();
        }
      } catch {
        // ignore PiP failures
      }
    })();
  };

  const retryVideo = () => {
    const element = videoRef.current;
    if (!element) return;
    setFailed(false);
    lastKnownRef.current = null;
    lastSaveRef.current = 0;
    try {
      element.load();
    } catch {
      // ignore
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target && ['INPUT', 'BUTTON', 'A', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
    if (!videoRef.current) return;
    if (event.key === ' ' || event.key === 'k' || event.key === 'K') {
      event.preventDefault();
      togglePlay();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nudge(-5);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      nudge(5);
    } else if (event.key === 'm' || event.key === 'M') {
      toggleMute();
    } else if (event.key === 'f' || event.key === 'F') {
      toggleFullscreen();
    }
  };

  const playedPercent =
    safeDuration > 0 ? Math.min(100, Math.max(0, (currentTime / safeDuration) * 100)) : 0;
  const bufferedPercent =
    safeDuration > 0
      ? Math.min(100, Math.max(playedPercent, (bufferedEnd / safeDuration) * 100))
      : 0;
  const seekStyle = {
    '--vp-played': `${playedPercent}%`,
    '--vp-buffered': `${bufferedPercent}%`,
  } as CSSProperties;
  const volumePercent = Math.round((muted ? 0 : volume) * 100);
  const volumeStyle = { '--vp-vol': `${volumePercent}%` } as CSSProperties;
  const resumePercent =
    resumeFrom > 0 && safeDuration > 0
      ? Math.min(100, Math.round((resumeFrom / safeDuration) * 100))
      : 0;
  const controlsHidden = started && !controlsVisible;

  return (
    <div
      ref={frameRef}
      className={`video-frame video-player${!started && !failed ? ' is-cover' : ''}${controlsHidden ? ' is-idle' : ''}`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerMove={handleActivity}
      onPointerDown={handleActivity}
      onFocus={handleActivity}
      aria-label={`پخش‌کنندهٔ ${title}`}
    >
      <span className="video-badge">{video.isDemo ? 'ویدیوی نمونه' : 'ویدیوی جلسه'}</span>
      <video
        ref={videoRef}
        playsInline
        preload="metadata"
        poster={video.poster}
        onClick={togglePlay}
        onDoubleClick={toggleFullscreen}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={(event) => {
          const element = event.currentTarget;
          const time = element.currentTime;
          setCurrentTime(time);
          onTimeUpdate(time);
          persistPosition();
          syncBuffered(element);
        }}
        onProgress={(event) => syncBuffered(event.currentTarget)}
        onPlay={() => {
          playingRef.current = true;
          setPlaying(true);
          setStarted(true);
          setFailed(false);
          setWaiting(false);
          setControlsVisible(true);
          scheduleHide();
        }}
        onPlaying={() => setWaiting(false)}
        onWaiting={() => {
          if (playingRef.current) setWaiting(true);
        }}
        onCanPlay={() => setWaiting(false)}
        onPause={() => {
          playingRef.current = false;
          setPlaying(false);
          setWaiting(false);
          clearHideTimer();
          setControlsVisible(true);
          persistPosition(true);
        }}
        onSeeked={(event) => {
          const time = event.currentTarget.currentTime;
          setCurrentTime(time);
          onTimeUpdate(time);
          persistPosition(true);
        }}
        onVolumeChange={(event) => {
          setMuted(event.currentTarget.muted);
          setVolume(event.currentTarget.volume);
        }}
        onEnded={() => {
          clearWatchPosition(watchKey);
          playingRef.current = false;
          setPlaying(false);
          setWaiting(false);
          setStarted(false);
          setResumeFrom(0);
          setCurrentTime(0);
          clearHideTimer();
          setControlsVisible(true);
          onEnded();
        }}
        onError={() => {
          playingRef.current = false;
          setPlaying(false);
          setWaiting(false);
          setStarted(false);
          setFailed(true);
        }}
      >
        <source src={video.url} type="video/mp4" />
        مرورگر شما از پخش این ویدیو پشتیبانی نمی‌کند.
      </video>

      {failed ? (
        <div className="vp-error" role="alert">
          <span className="vp-error-icon">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="vp-error-title">پخش ویدیو ممکن نشد</p>
          <p className="vp-error-text">اتصال یا فایل ویدیو را بررسی کن و دوباره تلاش کن.</p>
          <button type="button" className="video-cover-primary" onClick={retryVideo}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            تلاش دوباره
          </button>
        </div>
      ) : null}

      {waiting && started && !failed ? (
        <span className="vp-spinner" aria-hidden="true">
          <Loader2 className="h-8 w-8 animate-spin" />
        </span>
      ) : null}

      {!started && !failed ? (
        <div className="video-cover" onClick={() => handleStart(false)} role="presentation">
          <span className="video-cover-play">
            <Play className="ms-1 h-6 w-6" aria-hidden="true" />
          </span>
          <span className="video-cover-title">{title}</span>
          <span className="video-cover-sub">
            {resumeFrom > 0 ? (
              <>
                آخرین بار تا <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatClock(resumeFrom)}</span> دیده‌ای
                <span className="opacity-40"> · </span>
                {toPersianDigits(resumePercent)}٪ تماشا شده
              </>
            ) : (
              <>
                <span>برای پخش کلیک کن</span>
                <span className="opacity-40"> · </span>
                <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatClock(displayDuration)}</span>
                <span className="opacity-40"> · </span>
                <span>{formatDuration(displayDuration)}</span>
              </>
            )}
          </span>
          <div className="video-cover-actions">
            <button
              type="button"
              className="video-cover-primary"
              onClick={(event) => {
                event.stopPropagation();
                handleStart(false);
              }}
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {resumeFrom > 0 ? `ادامه از ${formatClock(resumeFrom)}` : 'پخش ویدیو'}
            </button>
            {resumeFrom > 0 ? (
              <button
                type="button"
                className="video-cover-secondary"
                onClick={(event) => {
                  event.stopPropagation();
                  handleStart(true);
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                شروع از ابتدا
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {started && !failed ? (
        <div className="vp-bar" onClick={(event) => event.stopPropagation()}>
          <input
            type="range"
            className="vp-seek"
            dir="ltr"
            min={0}
            max={safeDuration > 0 ? safeDuration : 0}
            step={0.1}
            value={Math.min(currentTime, safeDuration)}
            onChange={(event) => seekTo(Number(event.target.value))}
            style={seekStyle}
            aria-label="زمان پخش"
          />
          <div className="vp-row">
            <div className="vp-group">
              <button
                type="button"
                className="vp-btn vp-btn-main"
                onClick={togglePlay}
                aria-label={playing ? 'توقف پخش' : 'پخش'}
                title={playing ? 'توقف پخش' : 'پخش'}
              >
                {playing ? (
                  <Pause className="h-[18px] w-[18px]" aria-hidden="true" />
                ) : (
                  <Play className="ms-0.5 h-[18px] w-[18px]" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="vp-btn vp-skip"
                onClick={() => nudge(-SKIP_SECONDS)}
                aria-label="۱۰ ثانیه عقب‌تر"
                title="۱۰ ثانیه عقب‌تر"
              >
                <RotateCcw aria-hidden="true" />
              </button>
              <button
                type="button"
                className="vp-btn vp-skip"
                onClick={() => nudge(SKIP_SECONDS)}
                aria-label="۱۰ ثانیه جلوتر"
                title="۱۰ ثانیه جلوتر"
              >
                <RotateCw aria-hidden="true" />
              </button>
              <span className="vp-time" dir="ltr">
                {formatClock(currentTime)}
                <i>/</i>
                {formatClock(displayDuration)}
              </span>
            </div>
            <div className="vp-group">
              <button
                type="button"
                className="vp-btn vp-rate"
                onClick={cycleRate}
                aria-label={`سرعت پخش ${formatRate(rate)}`}
                title="سرعت پخش"
              >
                {formatRate(rate)}
              </button>
              <button
                type="button"
                className="vp-btn vp-volume"
                onClick={toggleMute}
                aria-label={muted || volume === 0 ? 'باز کردن صدا' : 'بی‌صدا کردن'}
                title={muted || volume === 0 ? 'باز کردن صدا' : 'بی‌صدا کردن'}
              >
                {muted || volume === 0 ? (
                  <VolumeX aria-hidden="true" />
                ) : (
                  <Volume2 aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                className="vp-volume-range"
                dir="ltr"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(event) => changeVolume(Number(event.target.value))}
                style={volumeStyle}
                aria-label="میزان صدا"
              />
              {pipSupported ? (
                <button
                  type="button"
                  className="vp-btn vp-pip"
                  onClick={togglePip}
                  aria-label="پنجرهٔ شناور ویدیو"
                  title="پنجرهٔ شناور ویدیو"
                >
                  <PictureInPicture2 aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                className="vp-btn"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'}
                title={isFullscreen ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'}
              >
                {isFullscreen ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
