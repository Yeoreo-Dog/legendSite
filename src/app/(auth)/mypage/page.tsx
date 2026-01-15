import { CONFIG } from 'src/config-global';
import Mypage from 'src/sections/auth/mypage';

// ----------------------------------------------------------------------

export const metadata = { title: `마이페이지 - ${CONFIG.appName}` };

export default function Page() {
  return <Mypage />;
}
