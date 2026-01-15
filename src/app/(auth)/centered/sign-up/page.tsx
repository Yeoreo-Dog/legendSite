import { CONFIG } from 'src/config-global';

import { SignUpCenteredView } from 'src/sections/auth/sign-up-centered-view';

// ----------------------------------------------------------------------

export const metadata = { title: `회원가입 - ${CONFIG.appName}` };

export default function Page() {
  return <SignUpCenteredView />;
}
