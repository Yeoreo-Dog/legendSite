import { CONFIG } from 'src/config-global';

import Admin from 'src/sections/admin';

// ----------------------------------------------------------------------

export const metadata = { title: `관리자 - ${CONFIG.appName}` };

export default function ComponentsPage() {
  return <Admin />;
}
