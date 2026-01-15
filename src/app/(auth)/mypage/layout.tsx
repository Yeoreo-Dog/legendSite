import { MainLayout } from 'src/layouts/main';
import AuthGuard from 'src/utils/route-guard/AuthGuard';


// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <MainLayout>{children}</MainLayout>
    </AuthGuard>
  );
}
