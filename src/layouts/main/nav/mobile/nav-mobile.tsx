import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';

import useAuth from 'src/hooks/useAuth';

import { Logo } from 'src/components/logo';
import { NavUl } from 'src/components/nav-section';
import { Scrollbar } from 'src/components/scrollbar';

import { NavList } from './nav-mobile-list';

import type { NavMainProps } from '../types';

// ----------------------------------------------------------------------

export type NavMobileProps = NavMainProps & {
  open: boolean;
  onClose: () => void;
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
};

export function NavMobile({ data, open, onClose, slots, sx }: NavMobileProps) {
  const { user, logout } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor={'right'}
      PaperProps={{
        sx: {
          display: 'flex',
          flexDirection: 'column',
          width: 'var(--layout-nav-mobile-width)',
          ...sx,
        },
      }}
    >
      {slots?.topArea ?? (
        <Box display="flex" sx={{ pt: 3, pb: 2, pl: 2.5 }}>
          <Logo />
        </Box>
      )}

      <Scrollbar fillContent>
        <Box component="nav" display="flex" flexDirection="column" flex="1 1 auto" sx={{ pb: 3 }}>
          <NavUl>
            {data.map((list) => (
              <NavList key={list.title} data={list} />
            ))}
          </NavUl>
        </Box>
      </Scrollbar>
      {user && (
        <Box gap={1.5} display="flex" sx={{ px: 2.5 }}>
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={() => router.push(paths.mypage)}
            sx={{ px: 2 }}
          >
            마이페이지
          </Button>
        </Box>
      )}
      <Box gap={1.5} display="flex" sx={{ px: 2.5, py: 3 }}>
        {user ? (
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={() => logout()}
            sx={{ px: 2 }}
          >
            로그아웃
          </Button>
        ) : (
          <Button
            fullWidth
            size="large"
            variant="contained"
            onClick={() => router.push(paths.signIn)}
            sx={{ px: 2 }}
          >
            로그인
          </Button>
        )}
      </Box>
    </Drawer>
  );
}
