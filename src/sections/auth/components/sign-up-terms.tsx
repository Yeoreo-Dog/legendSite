import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

// ----------------------------------------------------------------------

type SignUpTermsProps = {
  sx?: SxProps<Theme>;
};

export function SignUpTerms({ sx }: SignUpTermsProps) {
  return (
    <Box
      component="span"
      sx={{
        mt: 3,
        display: 'block',
        textAlign: 'center',
        typography: 'caption',
        color: 'text.secondary',
        ...sx,
      }}
    >
      <Link underline="always" color="text.primary">
        이용약관
      </Link>
      {' 및 '}
      <Link underline="always" color="text.primary">
        개인정보처리방침
      </Link>
      에 동의합니다.
    </Box>
  );
}
