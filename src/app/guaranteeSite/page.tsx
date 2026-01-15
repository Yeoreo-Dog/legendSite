import { CONFIG } from 'src/config-global';

import GuaranteeSite from 'src/sections/guaranteeSite';

// ----------------------------------------------------------------------

export const metadata = { title: `보증사이트 - ${CONFIG.appName}` };

export default function Page() {
  return <GuaranteeSite />;
}
