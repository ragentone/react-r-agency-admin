import {
  ArrowDown,
  ArrowUp,
  Bug,
  CalendarClock,
  ChevronsUp,
  CircleCheck,
  CircleDashed,
  CircleDot,
  CircleHelp,
  CirclePause,
  Globe,
  Lightbulb,
  Minus,
  Rocket,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  SprayCan,
  SquareCheck,
  Waypoints,
  Zap,
} from 'lucide-react';

export const KIND_ICONS = {
  bug: Bug,
  wish: Lightbulb,
  question: CircleHelp,
  task: SquareCheck,
  feature: Sparkles,
  cleanup: SprayCan,
};
export const PRIORITY_ICONS = { low: ArrowDown, normal: Minus, high: ArrowUp, urgent: ChevronsUp };
export const STATUS_ICONS = {
  new: CircleDashed,
  doing: CircleDot,
  waiting: CirclePause,
  done: CircleCheck,
};
export const AREA_ICONS = {
  admin: ShieldCheck,
  web: Globe,
  app: Smartphone,
  runtime: Server,
  mesh: Waypoints,
};
export const STAGE_ICONS = {
  now: Zap,
  planned: CalendarClock,
  idea: Lightbulb,
  done: CircleCheck,
  deploy: Rocket,
};

/** Icon sets by the prefix of the translation key (`status.new` …). */
export const ICON_SETS = {
  kind: KIND_ICONS,
  priority: PRIORITY_ICONS,
  status: STATUS_ICONS,
  area: AREA_ICONS,
  stage: STAGE_ICONS,
};
