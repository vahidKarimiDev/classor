import type { ClassItem } from '../../types/content';
import { site } from '../site';
import {
  callout,
  code,
  heading,
  list,
  makeSession,
  note,
  prep,
  paragraph,
  table,
  task,
} from '../helpers';

export const englishPre: ClassItem = {
  id: 'english-pre-university',
  title: 'زبان انگلیسی پیش‌دانشگاهی-ترکیبی',
  subtitle: 'مرور ساختارهای پایه، واژگان کاربردی و مهارت خواندن؛ با تمرین‌های کلاسی و نوشتاری.',
  description:
    'درس زبان عمومی پیش‌دانشگاهی برای تثبیت گرامر پایه، گسترش دایرهٔ واژگان و تقویت خواندن و نوشتن.',
  longDescription:
    'در این کلاس قرار نیست صدها کلمه را حفظ کنیم؛ هدف این است که ساختار جمله را بشناسیم، از زمان‌های پرکاربرد درست استفاده کنیم و متن‌های کوتاه را با درک مطلب بخوانیم. هر جلسه یک موضوع گرامری، یک دستهٔ واژگان و یک تمرین نوشتاری کوتاه دارد و در پایان با مرور و آماده‌سازی آزمون جمع‌بندی می‌کنیم.',
  tone: 'violet',
  icon: 'languages',
  cover: './covers/english-pre-university.svg',
  tags: ['گرامر', 'واژگان', 'Reading', 'Writing'],
  audience: 'دانشجویان درس زبان انگلیسی پیش‌دانشگاهی و کسانی که می‌خواهند پایه‌های زبان را دوباره و منظم مرور کنند.',
  prerequisites: ['آشنایی با الفبای انگلیسی و خواندن جملات ساده'],
  sourceLabel: site.sourceLabel,
  groupCode: '300500',
  meetings: [{ day: 'tuesday', start: '12:00', end: '14:00' }],
  updatedAt: '2026-12-18',
  sessions: [
    makeSession({
      id: 'en-01',
      number: 1,
      title: 'ساختار جمله و زمان‌های حال',
      summary:
        'اجزای اصلی جملهٔ انگلیسی، ترتیب کلمات، حال ساده و حال استمراری و تفاوت کاربرد آن‌ها.',
      date: '2026-11-17',
      startTime: '12:00',
      endTime: '14:00',
      transcript: [
        { start: 0, section: 'Sentence Structure', text: 'Welcome to our first class. In this session we start with the basic building blocks of an English sentence: the subject and the verb. Every complete sentence needs at least these two parts.' },
        { start: 720, text: 'The usual word order in English is subject, verb, object. Unlike Persian, the verb usually comes before the object. For example, we say “Ali eats an apple,” not “Ali an apple eats.”' },
        { start: 1650, section: 'Present Simple vs. Present Continuous', text: 'We use the present simple for habits, routines, facts and permanent situations. Remember to add -s or -es to the verb when the subject is he, she or it.', note: 'در حال ساده، اگر فاعل سوم‌شخص مفرد باشد، s به فعل اضافه می‌شود: She studies every day.' },
        { start: 2600, text: 'The present continuous describes actions happening now or around now, temporary situations and fixed arrangements in the near future. Its form is am, is or are plus the verb with -ing.' },
        { start: 3560, text: 'Some verbs are not usually used in continuous forms because they describe states, not actions. Know, believe, like and want are good examples. We say “I know him,” not “I am knowing him.”' },
        { start: 4580, section: 'Reading & Writing', text: 'In the reading part, we looked at a short text about a university student’s daily routine. Before reading, look at the title and the first sentence to predict the topic; this simple habit makes reading much easier.' },
        { start: 5580, text: 'For writing, remember that every English sentence starts with a capital letter and ends with a full stop, a question mark or an exclamation mark. Keep your sentences short and clear at the beginning.' },
        { start: 6500, section: 'Summary', text: 'To sum up, learn the sentence pattern, pay attention to the third-person -s and choose between simple and continuous based on meaning, not on the Persian translation.' },
      ],
      instructorNotes: [
        note('Subject + Verb + Object', 'ترتیب پایه در انگلیسی برخلاف فارسی است؛ فعل قبل از مفعول می‌آید.', 720),
        note('سوم‌شخص مفرد در حال ساده', 'با he/she/it فعل s می‌گیرد و در سؤال و منفی از does/doesn’t استفاده می‌کنیم.', 1650),
        note('افعال حالتی', 'افعالی مثل know و like معمولاً ing نمی‌گیرند.', 3560),
      ],
      tasks: [
        task('تمرین حال ساده و استمراری', 'تمرین', 'ده جمله را با زمان درست کامل کن و دلیل انتخاب زمان را بنویس.', 'جلسهٔ بعد'),
        task('نوشتن پنج جمله دربارهٔ روزت', 'تمرین', 'پنج جملهٔ کوتاه دربارهٔ کارهای روزمره‌ات بنویس؛ دو جمله حال ساده و دو جمله حال استمراری باشد.'),
        task('واژگان روزمره', 'مطالعه', 'فهرست بیست فعل پرکاربرد مربوط بهroutine روزانه را مرور کن و برای هر کدام یک جملهٔ کوتاه بساز.'),
      ],
      preparation: [
        prep('Write a five-line summary of present simple vs. present continuous with one example each and bring it to class.'),
        prep('Make a list of ten daily-routine verbs and write one present-simple sentence for each.'),
        prep('Note two sentences from the reading passage that show the difference between the two tenses.'),
      ],
      handout: [
        heading('Present Simple vs. Present Continuous'),
        table(
          ['زمان', 'ساختار', 'کاربرد', 'نشانه‌ها'],
          [
            ['حال ساده', 'فعل ساده (با s برای سوم‌شخص)', 'عادت، واقعیت، برنامهٔ ثابت', 'always, usually, every day'],
            ['حال استمراری', 'am/is/are + verb-ing', 'عمل در حال انجام، وضعیت موقت', 'now, at the moment, today'],
          ]
        ),
        code('She studies English every evening.\nShe is studying English right now.\nDoes she study on Fridays?\nShe does not study on Fridays.', 'text', 'مثال‌های حال ساده'),
        callout('warning', 'اشتباه رایج', 'در حال استمراری فراموش نکنیم که فعل to be را بیاوریم: “I am reading,” نه “I reading.”'),
      ],
    }),
    makeSession({
      id: 'en-02',
      number: 2,
      title: 'زمان‌های گذشته و داستان‌گویی',
      summary:
        'گذشتهٔ ساده و گذشتهٔ استمراری، افعال بی‌قاعده و پیوند دادن رویدادها با while و when.',
      date: '2026-11-24',
      startTime: '12:00',
      endTime: '14:00',
      transcript: [
        { start: 0, section: 'Past Simple', text: 'Today we move to the past. We use the past simple for completed actions at a specific time in the past. Regular verbs take -ed, and irregular verbs have their own forms.' },
        { start: 760, text: 'Remember that the past form is the same for all subjects. We say “I went,” “she went,” “they went.” In questions and negatives we use did and the base form of the verb.' },
        { start: 1740, section: 'Spelling & Past Continuous', text: 'Spelling of regular past forms needs attention. Stop becomes stopped with double p, study becomes studied by changing y to i, and live becomes lived by adding only d.' },
        { start: 2700, text: 'The past continuous describes an action that was in progress at a certain moment in the past. Its form is was or were plus verb-ing. We often use it to set the scene in a story.', note: 'در داستان‌گویی، گذشتهٔ استمراری صحنه‌سازی می‌کند و گذشتهٔ ساده رویداد اصلی را بیان می‌کند.' },
        { start: 3680, section: 'Telling a Story', text: 'We often combine the two past tenses. In “I was studying when the phone rang,” the longer background action is in the past continuous and the shorter interrupting action is in the past simple.' },
        { start: 4660, section: 'Vocabulary & Reading', text: 'In the vocabulary section, we learned common irregular verbs in groups that share the same vowel change, such as sing-sang-sung and drink-drank-drunk. Grouping them makes memorisation easier.' },
        { start: 5640, text: 'For the reading task, underline time expressions such as yesterday, last night and in 2010. They are strong clues that the past tense is needed.' },
        { start: 6520, section: 'Summary', text: 'To wrap up, use past simple for completed events and past continuous for background actions. Tell a short story about last weekend using at least five verbs in the past.' },
      ],
      instructorNotes: [
        note('ساختار سؤال و منفی در گذشته', 'با did فعل به شکل ساده برمی‌گردد: Did you go? / I didn’t go.', 760),
        note('when و while', 'بعد از while معمولاً گذشتهٔ استمراری و بعد از when اغلب گذشتهٔ ساده می‌آید.', 3680),
        note('افعال بی‌قاعده را گروهی حفظ کن', 'افعال هم‌الگو را کنار هم قرار بده؛ حفظ کردنشان راحت‌تر می‌شود.', 4660),
      ],
      tasks: [
        task('تمرین گذشتهٔ ساده', 'تمرین', 'متن کوتاهی را با فعل‌های داده‌شده کامل کن و شکل گذشتهٔ درست را بنویس.', 'جلسهٔ بعد'),
        task('نوشتن یک پاراگراف داستانی', 'پروژه', 'دربارهٔ آخر هفتهٔ گذشته یک پاراگراف بنویس و دست‌کم دو جمله با when یا while بساز.'),
        task('مرور افعال بی‌قاعده', 'مطالعه', 'سی فعل بی‌قاعدهٔ پرکاربرد را در سه ستون (شکل ساده، گذشته، قسمت سوم) بنویس.'),
      ],
      preparation: [
        prep('Write a short summary of past simple and past continuous rules in your own words and bring it next session.'),
        prep('Choose ten irregular verbs from the class list and write their past forms in three columns.'),
        prep('Write three sentences about last weekend using when and while.'),
      ],
      handout: [
        heading('Past Simple and Past Continuous'),
        paragraph('گذشتهٔ ساده برای کار تمام‌شده در گذشته و گذشتهٔ استمراری برای کاری که در یک بازهٔ زمانی در گذشته در جریان بود استفاده می‌شود.'),
        code('I was watching TV when Maryam called me.\nWhile they were playing football, it started to rain.\nShe went to the library yesterday.\nDid you finish your homework?', 'text', 'نمونه‌جمله‌ها'),
        table(
          ['ساختار', 'مثبت', 'منفی', 'سؤال'],
          [
            ['گذشتهٔ ساده', 'She went home.', 'She didn’t go home.', 'Did she go home?'],
            ['گذشتهٔ استمراری', 'She was reading.', 'She wasn’t reading.', 'Was she reading?'],
          ]
        ),
        callout('tip', 'نکتهٔ نگارشی', 'در گذشتهٔ ساده بعد از did فعل به شکل پایه برمی‌گردد؛ نگوییم “Did she went?”.'),
      ],
    }),
    makeSession({
      id: 'en-03',
      number: 3,
      title: 'واژه‌سازی و درک مطلب',
      summary:
        'پسوندها و پیشوندهای رایج، حدس معنی از بافت جمله و راهبردهای خواندن سریع و دقیق.',
      date: '2026-12-01',
      startTime: '12:00',
      endTime: '14:00',
      transcript: [
        { start: 0, section: 'Guessing Meaning from Context', text: 'In this session we focus on vocabulary building. You do not need to look up every new word. First, try to guess its meaning from the words around it.' },
        { start: 820, section: 'Word Building: Prefixes & Suffixes', text: 'Word parts are powerful clues. A prefix comes before the root and often changes the meaning, like un- in unhappy or re- in rewrite. A suffix comes after the root and often changes the part of speech.' },
        { start: 1860, text: 'For example, teach is a verb, teacher is a person, and teaching is the activity. Knowing common suffixes such as -er, -ment, -ness and -able helps you understand new words without a dictionary.', note: 'قبل از استفاده از دیکشنری، از پیشوند و پسوند برای حدس معنی واژهٔ ناشناخته استفاده کن.' },
        { start: 2900, section: 'Reading Strategies: Skimming & Scanning', text: 'When you read a passage, first skim it quickly to get the general idea. Look at the title, the first and last paragraphs, and the topic sentence of each paragraph.' },
        { start: 3880, text: 'Then scan for specific information. If a question asks for a date or a name, do not read every word again; move your eyes quickly to find that kind of detail.' },
        { start: 4860, section: 'Linking Words & Class Passage', text: 'Another useful skill is noticing linking words. Words like however, therefore, because and although show how ideas are connected, and they often appear in comprehension questions.' },
        { start: 5760, text: 'In class we read a short passage about learning online. We identified the main idea, two supporting details and the meaning of three new words from context.' },
        { start: 6600, section: 'Summary', text: 'To conclude, build vocabulary in families of words, not as a long list. And remember: skim for the general idea, scan for details, and use context before reaching for a dictionary.' },
      ],
      instructorNotes: [
        note('حدس معنی از بافت', 'کلمهٔ ناشناخته را در جمله ببین؛ گاهی جملهٔ قبل یا بعد معنی را روشن می‌کند.', 0),
        note('خانوادهٔ واژه‌ها', 'ریشه، پیشوند و پسوند را با هم یاد بگیر؛ از یک ریشه چند واژه می‌سازی.', 1860),
        note('Skimming و Scanning', 'برای ایدهٔ کلی سریع بخوان (skim) و برای جزئیات خاص دنبال کلمهٔ کلیدی بگرد (scan).', 2900),
      ],
      tasks: [
        task('تمرین واژه‌سازی', 'تمرین', 'از ده ریشهٔ داده‌شده، با افزودن پیشوند و پسوند دست‌کم سه واژه بساز و نقش دستوری هر کدام را بنویس.', 'جلسهٔ بعد'),
        task('درک مطلب یک متن کوتاه', 'تمرین', 'یک متن کوتاه انگلیسی بخوان و ایدهٔ اصلی، دو جزئیات پشتیبان و معنی سه واژهٔ جدید را از بافت بنویس.'),
        task('مرور واژگان جلسات قبل', 'مطالعه', 'واژگان دو جلسهٔ گذشته را در قالب جمله مرور کن؛ نه فقط ترجمهٔ تک‌کلمه‌ای.'),
      ],
      preparation: [
        prep('Make a word-family chart for five roots from the session and bring it to class.'),
        prep('Write a one-paragraph summary of skimming and scanning with one example for each.'),
        prep('Read a short English text at home and bring the main idea plus two new words you guessed from context.'),
      ],
      handout: [
        heading('Word Building'),
        table(
          ['جزء', 'نمونه', 'کارکرد'],
          [
            ['پیشوند', 'un- (unhappy), re- (rewrite)', 'تغییر یا تأکید معنی'],
            ['پسوند اسم‌ساز', '-er (teacher), -ness (happiness)', 'ساختن اسم'],
            ['پسوند صفت‌ساز', '-ful (useful), -able (readable)', 'ساختن صفت'],
          ]
        ),
        heading('Reading Strategies', 3),
        list([
          '**Skimming:** مرور سریع متن برای فهم موضوع کلی.',
          '**Scanning:** جستجوی سریع برای یافتن اطلاعات مشخص مثل عدد، نام یا تاریخ.',
          '**Context clues:** استفاده از جمله‌های اطراف برای حدس معنی واژهٔ جدید.',
          '**Linking words:** توجه به however، therefore، because و although برای فهم ارتباط جمله‌ها.',
        ]),
        callout('tip', 'برای آزمون', 'اول سؤال‌ها را بخوان، بعد متن را scan کن. لازم نیست کل متن را کلمه‌به‌کلمه ترجمه کنی.'),
      ],
    }),
    makeSession({
      id: 'en-04',
      number: 4,
      title: 'جملات شرطی، مجهول و مرور آزمون',
      summary:
        'شرطی نوع اول و دوم، ساخت مجهول در زمان‌های اصلی و جمع‌بندی نکات پرتکرار آزمون.',
      date: '2026-12-08',
      startTime: '12:00',
      endTime: '14:00',
      transcript: [
        { start: 0, section: 'First Conditional', text: 'Today we review two structures that appear frequently in exams: conditionals and the passive voice. Let us start with conditionals.' },
        { start: 720, text: 'A first conditional sentence describes a real or possible situation in the future: If it rains, we will stay at home. The if-clause uses the present simple, and the main clause uses will plus the base verb.' },
        { start: 1700, section: 'Second Conditional', text: 'The second conditional describes an unreal or imaginary situation in the present or future: If I had more time, I would learn another language. Here the if-clause uses the past simple.' },
        { start: 2680, text: 'Remember that we do not usually use will in the if-clause and we do not use would in the if-clause of the second conditional either. The if-clause and main clause can change order with a comma in the middle.', note: 'در جملهٔ شرطی، اگر if clause اول بیاید بین دو بخش ویرگول می‌گذاریم؛ اگر main clause اول بیاید ویرگول لازم نیست.' },
        { start: 3700, section: 'Passive Voice', text: 'Now look at the passive voice. We use it when the action is more important than the doer, or when we do not know who did the action. The object of the active sentence becomes the subject of the passive.' },
        { start: 4680, text: 'The structure is a form of be plus the past participle. Present simple passive: English is spoken in many countries. Past simple passive: The letter was sent yesterday.' },
        { start: 5700, text: 'When the doer is important, we add by plus the agent at the end. Otherwise, we usually leave it out. Only verbs that take an object can normally be made passive.' },
        { start: 6640, section: 'Exam Preparation', text: 'For exam preparation, review irregular participles, time markers and question formation. Practice reading the whole sentence before choosing an answer, because small words like not and by change the meaning.' },
      ],
      instructorNotes: [
        note('شرطی اول', 'if + حال ساده، main clause + will؛ برای موقعیت‌های واقعی و ممکن.', 720),
        note('شرطی دوم', 'if + گذشتهٔ ساده، main clause + would؛ برای موقعیت‌های خیالی.', 1700),
        note('ساخت مجهول', 'be در زمان مناسب + قسمت سوم فعل (past participle).', 4680),
      ],
      tasks: [
        task('تمرین جملات شرطی', 'تمرین', 'ده جملهٔ ناقص را با شرطی نوع اول یا دوم کامل کن و دلیل انتخاب را بنویس.', 'جلسهٔ بعد'),
        task('تبدیل جمله به مجهول', 'تمرین', 'هشت جملهٔ معلوم را به مجهول تبدیل کن و در دو جمله عامل (by ...) را نگه دار.'),
        task('آزمونک شخصی', 'تحقیق', 'از هر موضوع گرامری این ترم پنج سؤال چهارگزینه‌ای بنویس و پاسخ آن‌ها را در برگهٔ جدا یادداشت کن.'),
      ],
      preparation: [
        prep('Write a one-page summary of conditionals and passive voice formulas and bring it to the review session.'),
        prep('Review the ten most common mistakes of the term and write them on a small sheet.'),
        prep('Prepare five exam-style questions with answers on a separate page for the final review.'),
      ],
      handout: [
        heading('Conditionals'),
        table(
          ['نوع', 'ساختار', 'کاربرد', 'مثال'],
          [
            ['اول', 'If + present simple, will + base verb', 'موقعیت ممکن در آینده', 'If it rains, we will stay home.'],
            ['دوم', 'If + past simple, would + base verb', 'موقعیت خیالی', 'If I had time, I would travel.'],
          ]
        ),
        heading('Passive Voice', 3),
        table(
          ['زمان', 'معلوم', 'مجهول'],
          [
            ['حال ساده', 'They clean the room.', 'The room is cleaned.'],
            ['گذشتهٔ ساده', 'She wrote the letter.', 'The letter was written.'],
            ['حال کامل', 'They have finished the work.', 'The work has been finished.'],
          ]
        ),
        callout('warning', 'در آزمون دقت کن', 'در سؤال‌های مجهول، زمان جمله را از روی فعل to be تشخیص بده و قسمت سوم فعل را با شکل ساده اشتباه نگیر.'),
      ],
    }),
  ],
};
