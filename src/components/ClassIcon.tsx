import { Atom, Briefcase, Code2, Languages, Sigma } from 'lucide-react';
import type { ClassIcon as ClassIconName } from '../types/content';

const icons = {
  monitor: Code2,
  code: Code2,
  atom: Atom,
  briefcase: Briefcase,
  sigma: Sigma,
  languages: Languages,
};

export function ClassIcon({
  name,
  className,
}: {
  name: ClassIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} strokeWidth={1.8} aria-hidden="true" />;
}
