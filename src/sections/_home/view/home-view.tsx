'use client';

import { Box, Container, useMediaQuery, useTheme } from '@mui/material';

import { m } from 'framer-motion';
import Image from 'next/image';

import { MotionViewport, varFade } from 'src/components/animate';
import { CONFIG } from 'src/config-global';
// ----------------------------------------------------------------------

export const AnimatedDiv = ({ children }: { children: React.ReactNode }) => {
  const variants = varFade({ distance: 24 }).inUp;
  return <m.div variants={variants}>{children}</m.div>;
};

export function HomeView() {
  const theme = useTheme();
  const matchDownSm = useMediaQuery(useTheme().breakpoints.down('sm'));

  return (
    <Box
      component="section"
      sx={{
        overflow: 'hidden',
        position: 'relative',
        [theme.breakpoints.up('md')]: {
          display: 'flex',
          alignItems: 'center',
        },
      }}
    >
      <Container
        sx={{
          display: 'flex',
          justifyContent: 'center',
          [theme.breakpoints.up('md')]: {
            alignItems: 'center',
            justifyContent: 'unset',
          },
        }}
        component={MotionViewport}
      >
        <Box mt={{ xs: 15 }} mr={{ xs: 20 }}>
          {/* <AnimatedDiv>
            {!matchDownSm && (
              <Image
                src={`${CONFIG.assetsDir}/assets/images/home/web_img_text.png`}
                alt="img"
                width={482}
                height={540}
              />
            )}
          </AnimatedDiv> */}
        </Box>
      </Container>
    </Box>
  );
}
