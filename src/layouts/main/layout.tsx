'use client';

import type { Breakpoint, SxProps, Theme } from '@mui/material/styles';

import { useRouter } from 'next/navigation';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import useAuth from 'src/hooks/useAuth';

import { varAlpha } from 'src/theme/styles';

import {
  AnimateBorder,
  BackToTop,
  ScrollProgress,
  useScrollProgress,
} from 'src/components/animate';
import { Logo } from 'src/components/logo';

import { CONFIG } from 'src/config-global';
import Providers from 'src/store/provider';
import BlogDeployBackDrop from 'src/ui-component/BlogDeployBackDrop';
import { MenuButton } from '../components/menu-button';
import { navData as navList } from '../config-nav-main';
import { HeaderSection } from '../core/header-section';
import { LayoutSection } from '../core/layout-section';
import { Main } from './main';
import { NavDesktop } from './nav/desktop';
import { NavMobile } from './nav/mobile';
import { Y } from 'src/store/constants';
import BlogDeployDialog from 'src/ui-component/BlogDeployDialog';
import { Stack, useMediaQuery } from '@mui/system';

// ----------------------------------------------------------------------

export type MainLayoutProps = {
  sx?: SxProps<Theme>;
  children: React.ReactNode;
  header?: {
    sx?: SxProps<Theme>;
  };
};

export function MainLayout({ sx, children, header }: MainLayoutProps) {
  const { user, isLoggedIn, logout } = useAuth();

  const router = useRouter();

  const theme = useTheme();
  const matchDownMd = useMediaQuery(useTheme().breakpoints.down('md'));
  const matchDownSm = useMediaQuery(useTheme().breakpoints.down('sm'));

  const openMobileNav = useBoolean();
  const pageProgress = useScrollProgress();
  const layoutQuery: Breakpoint = 'md';
  const navData =
    user?.adminYn === Y ? navList.concat({ title: '관리자', path: paths.admin }) : navList;

  return (
    <Providers>
      <BlogDeployBackDrop />
      <BlogDeployDialog />
      <LayoutSection
        /** **************************************
         * Header
         *************************************** */
        headerSection={
          <HeaderSection
            layoutQuery={layoutQuery}
            sx={{
              // position: { md: 'fixed' },
              ...header?.sx,
            }}
            slots={{
              topArea: (
                <Alert severity="info" sx={{ display: 'none', borderRadius: 0 }}>
                  This is an info Alert.
                </Alert>
              ),
              leftArea: <Logo />,
              centerArea: (
                <Box gap={{ [layoutQuery]: 5 }} display="flex" alignItems="center">
                  {/* -- Searchbar -- */}
                  {/* <Searchbar /> */}
                  {/* -- Language popover -- */}
                  {/* <LanguagePopover data={langs} /> */}
                  {/* -- Settings button -- */}
                  {/* <SettingsButton /> */}
                  {/* -- Purchase button -- */}
                  {!matchDownMd ? (
                    <NavDesktop data={navData} />
                  ) : (
                    <>
                      <MenuButton
                        onClick={openMobileNav.onTrue}
                        sx={{
                          [theme.breakpoints.up(layoutQuery)]: { display: 'none' },
                        }}
                      />
                      <NavMobile
                        data={navData}
                        open={openMobileNav.value}
                        onClose={openMobileNav.onFalse}
                      />
                    </>
                  )}
                </Box>
              ),
              rightArea: (
                <Stack direction={'row'} spacing={2}>
                  {isLoggedIn && (
                    <Box
                      sx={{
                        borderRadius: 1,
                        position: 'relative',
                        bgcolor: 'text.primary',
                        color: 'background.paper',
                        display: { xs: 'none', [layoutQuery]: 'inline-flex' },
                      }}
                    >
                      <AnimateBorder
                        animate={{
                          duration: 12,
                          distance: 40,
                          color: [theme.vars.palette.primary.main, theme.vars.palette.warning.main],
                          outline: `135deg, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.04)}, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.04)}`,
                        }}
                        sx={{ width: 1, height: 1, minHeight: 'auto', position: 'absolute' }}
                      />

                      <Button
                        variant="text"
                        rel="noopener"
                        onClick={() => router.push(paths.mypage)}
                        sx={{ px: 2 }}
                      >
                        마이페이지
                      </Button>
                    </Box>
                  )}
                  <Box
                    sx={{
                      borderRadius: 1,
                      position: 'relative',
                      bgcolor: theme.vars.palette.primary.main,
                      color: 'background.paper',
                      display: { xs: 'none', [layoutQuery]: 'inline-flex' },
                    }}
                  >
                    <AnimateBorder
                      animate={{
                        duration: 12,
                        distance: 40,
                        color: theme.vars.palette.primary.main,
                        outline: `135deg, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.04)}, ${varAlpha(theme.vars.palette.primary.mainChannel, 0.04)}`,
                      }}
                      sx={{ width: 1, height: 1, minHeight: 'auto', position: 'absolute' }}
                    />

                    {user ? (
                      <Button variant="text" rel="noopener" onClick={() => logout()} sx={{ px: 2 }}>
                        로그아웃
                      </Button>
                    ) : (
                      <Button
                        variant="text"
                        rel="noopener"
                        onClick={() => router.push(paths.signIn)}
                        sx={{ px: 2 }}
                      >
                        로그인
                      </Button>
                    )}
                  </Box>
                </Stack>
              ),
            }}
          />
        }
        /** **************************************
         * Style
         *************************************** */
        sx={sx}
      >
        <Main sx={{}}>
          <ScrollProgress
            variant="linear"
            progress={pageProgress.scrollYProgress}
            sx={{ position: 'fixed' }}
          />
          <BackToTop />
          {children}
        </Main>
      </LayoutSection>
    </Providers>
  );
}
