import { AdminPanel } from '@ui/admin-kit';
import React from 'react';

import { DebugReportsTable } from './DebugReportsTable';

/** `/admin/debug`: client debug reports from frontend and app. */
export const DebugReportsArea: React.FC = () => (
  <>
    <AdminPanel flush={true}>
      <DebugReportsTable />
    </AdminPanel>
  </>
);
