import type { IPlanItem } from '../types';

const FOLDERS: Record<IPlanItem['area'], string> = {
  admin: '/Volumes/Dev/react-app-admin',
  web: '/Volumes/Dev/react-app-v2',
  app: '/Volumes/Dev/r_agency_app_expo',
  runtime: '/Volumes/Dev/runtime',
  mesh: '/Volumes/Dev/mesh/server',
};

/** A ready task text for the coding assistant (German, like the project rules). */
export const planBrief = (item: IPlanItem): string =>
  [
    `Aufgabe: ${item.title}`,
    item.note,
    `Ordner: ${FOLDERS[item.area]}`,
    'Regeln: keine neuen Branches, vor dem Bauen fragen, Dateien 50–200 Zeilen, Mobile First, shadcn, schwarz/weiß, border-border/50.',
  ]
    .filter(Boolean)
    .join('\n\n');
