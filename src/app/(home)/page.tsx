import { CONFIG } from 'src/config-global';
import { HomeView } from 'src/sections/_home/view/home-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: `홈 - ${CONFIG.appName}`,
  description:
    'The ZONE is built on top of MUI, a powerful library that provides flexible, customizable, and easy-to-use components.',
  keywords: '갤럭시 배포',
};

export default function Page() {
  return <HomeView />;
}
