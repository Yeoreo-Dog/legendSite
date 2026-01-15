import styled from '@emotion/styled';
import {
  Backdrop,
  CircularProgress,
  Typography,
  circularProgressClasses,
  linearProgressClasses,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import LinearProgress from '@mui/material/LinearProgress';
import { Box } from '@mui/system';
import { useSelector } from 'src/store';

const BorderLinearProgress = styled(LinearProgress)(() => ({
  height: 10,
  borderRadius: 5,
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
  },
}));

const BlogDeployBackDrop = () => {
  const matchDownMd = useMediaQuery(useTheme().breakpoints.down('md'));
  const backDrop = useSelector((state) => state.backdrop);

  return (
    <Backdrop open={backDrop.open} sx={{ zIndex: 1201 }}>
      {backDrop.progressOpen ? (
        <Box sx={{ width: matchDownMd ? '60%' : '35%' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ width: '100%', mr: 1 }}>
              <BorderLinearProgress
                variant="determinate"
                color="secondary"
                value={backDrop.progressValue}
                aria-label="secondary color progress"
              />
            </Box>
            <Box>
              <Typography variant="body2" color="white">
                {`${backDrop.progressValue}%`}
              </Typography>
            </Box>
          </Box>
        </Box>
      ) : (
        <CircularProgress
          disableShrink
          sx={{
            color: (theme) =>
              theme.palette.mode === 'dark' ? theme.palette.common : theme.palette.secondary.main,
            animationDuration: '550ms',
            background: 'initial',
            left: 0,
            [`& .${circularProgressClasses.circle}`]: {
              strokeLinecap: 'round',
            },
          }}
          size={40}
          thickness={4}
        />
      )}
    </Backdrop>
  );
};

export default BlogDeployBackDrop;
