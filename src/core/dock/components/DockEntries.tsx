import { useDock } from '../hooks';
import type { DockAlign, IDockEntry } from '../types.ts';
import { DockButton } from './DockButton.tsx';

const renderEntry = (entry: IDockEntry) =>
  'component' in entry ? (
    <entry.component key={entry.id} />
  ) : (
    <DockButton key={entry.id} entry={entry} />
  );

interface IDockEntriesProps {
  /** Groups to show, in this order. */
  aligns: DockAlign[];
  /** Entry ids to leave out (e.g. `scroll-top`). */
  exclude?: string[];
}

/** The registered dock entries of some groups, without the bar: used by the admin page header. */
const DockEntries = ({ aligns, exclude = [] }: IDockEntriesProps) => {
  const { entries } = useDock();
  return (
    <>
      {aligns.flatMap(align =>
        entries
          .filter(entry => (entry.align ?? 'center') === align && !exclude.includes(entry.id))
          .map(renderEntry)
      )}
    </>
  );
};

export { DockEntries };
