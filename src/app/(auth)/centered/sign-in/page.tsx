import { CONFIG } from 'src/config-global';

import { SignInCenteredView } from 'src/sections/auth/sign-in-centered-view';

// ----------------------------------------------------------------------

export const metadata = { title: `로그인 - ${CONFIG.appName}` };

export default function Page() {
  return <SignInCenteredView />;
}
