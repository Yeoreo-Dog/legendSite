import type { BoxProps } from '@mui/material/Box';
import type { CSSObject } from '@mui/material/styles';

import { forwardRef } from 'react';

import Box from '@mui/material/Box';
import Image from 'next/image';
import { RouterLink } from 'src/routes/components';

import { logoClasses } from './classes';
import { Stack, Typography } from '@mui/material';
import logo from 'public/assets/images/logo/logoSample.png';
// ----------------------------------------------------------------------

export type LogoProps = BoxProps & {
  href?: string;
  isSingle?: boolean;
  disableLink?: boolean;
};

export const Logo = forwardRef<HTMLDivElement, LogoProps>(
  ({ href = '/', isSingle = false, disableLink = false, sx, className, ...other }, ref) => {
    const singleLogo = <Typography variant="h5">G</Typography>;
    const fullLogo = (
      <Stack direction={'row'} spacing={0}>
        <Image src={logo} alt={'logo'} width={50} />
        <Typography variant="h5" alignSelf={'center'}>
          LEGEND
        </Typography>
      </Stack>
    );

    const baseStyles = {
      flexShrink: 0,
      color: 'inherit',
      textDecoration: 'none',
      display: 'inline-flex',
      verticalAlign: 'middle',
      width: isSingle ? 64 : 80,
      alignItems: 'center',
      justifyContent: 'center',
      ...sx,
    } as CSSObject;

    return (
      <Box
        ref={ref}
        component={RouterLink}
        href={href}
        className={logoClasses.root.concat(className ? ` ${className}` : '')}
        aria-label="logo"
        sx={{
          ...baseStyles,
          ...(disableLink && { pointerEvents: 'none' }),
        }}
        {...other}
      >
        {isSingle ? singleLogo : fullLogo}
      </Box>
    );
  }
);
