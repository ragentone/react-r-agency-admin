import { useIsMobile } from '@ui/shad-cn/hooks/use-media-query.tsx';

/** Admin drawers: from the bottom on mobile, from the right on desktop. */
export const useAdminDrawerSide = (): 'down' | 'right' => (useIsMobile() ? 'down' : 'right');
