import type { IPerson, ITicket } from '../../types';

/** Avatars shown in the bar; everyone else is behind „+n“. */
export const AVATARS_MAX = 4;

/** Me first, then the selected person, then whoever has the most open tickets. */
export const orderAdmins = (
  admins: IPerson[],
  tickets: ITicket[],
  myId: string | null,
  selected: string
): IPerson[] => {
  const open = new Map<string, number>();
  tickets.forEach(ticket => {
    const id = ticket.assignee?.id;
    if (id && ticket.status !== 'done') open.set(id, (open.get(id) ?? 0) + 1);
  });
  const rank = (id: string) =>
    id === myId ? Infinity : id === selected ? Number.MAX_SAFE_INTEGER : (open.get(id) ?? 0);
  return [...admins].sort((a, b) =>
    rank(a.id) === rank(b.id) ? a.alias.localeCompare(b.alias) : rank(b.id) > rank(a.id) ? 1 : -1
  );
};
