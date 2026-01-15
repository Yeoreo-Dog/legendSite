'use client';

import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  Grid,
  Stack,
  Tab,
  Tabs,
  useTheme,
} from '@mui/material';

import { useState } from 'react';
import BlogDeployTabPanel from 'src/ui-component/BlogDeployTabPanel';
import { isNumber } from 'util';
import { AnimatedDiv } from '../_home/view/home-view';
import PointList from './comps/PointList';
import UserList from './comps/UserList';
import { SignUpForm } from '../auth/components/sign-up-form';
import { dispatch } from 'src/store';
import { setDialog } from 'src/store/slices/dialog';
import { SignUpCenteredView } from '../auth/sign-up-centered-view';

const Admin = () => {
  const theme = useTheme();
  const [tabIndex, setTabIndex] = useState(0);

  const signUpPopUp = () => {
    const Content = () => {
      return (
        <>
          <DialogContent sx={{ padding: 2 }}>
            <SignUpCenteredView />
          </DialogContent>
          <DialogActions sx={{ pr: 2.5 }}>
            <Button onClick={() => dispatch(setDialog({ open: false }))} color="secondary">
              취소
            </Button>
          </DialogActions>
        </>
      );
    };
    const dialogOption = {
      open: true,
      dialogContent: <Content />,
    };
    dispatch(setDialog(dialogOption));
  };
  return (
    <AnimatedDiv>
      <Box
        sx={{
          pt: { xs: 0, sm: 10 },
          display: 'flex',
          position: 'relative',
          alignItems: 'center',
        }}
      >
        <Grid container padding={3}>
          <Grid
            item
            xs={12}
            sx={{ background: `${theme.palette.background.default}` }}
            borderRadius={3}
          >
            <Stack direction={'row'} justifyContent={'space-between'} sx={{ paddingRight: 4 }}>
              <Tabs
                value={tabIndex}
                variant="scrollable"
                onChange={(e, v) => {
                  if (isNumber(v)) {
                    setTabIndex(v);
                  }
                }}
                sx={{
                  '& button': {
                    ml: 3,
                  },
                  '& button.Mui-selected': {
                    color: theme.palette.primary.main,
                  },
                }}
              >
                <Tab label="거래처 관리" />
                <Tab label="충전 관리" />
              </Tabs>

              <Button
                sx={{ color: 'primary.main', minWidth: '0px !important' }}
                onClick={signUpPopUp}
              >
                회원생성
              </Button>
            </Stack>

            <BlogDeployTabPanel value={tabIndex} index={0}>
              <UserList />
            </BlogDeployTabPanel>
            <BlogDeployTabPanel value={tabIndex} index={1}>
              <PointList />
            </BlogDeployTabPanel>
          </Grid>
        </Grid>
      </Box>
    </AnimatedDiv>
  );
};
export default Admin;
