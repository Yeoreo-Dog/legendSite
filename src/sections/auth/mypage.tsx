'use client';

import { Box, Button, Grid, TextField, useTheme } from '@mui/material';
import { useBoolean } from 'src/hooks/use-boolean';
import useAuth from 'src/hooks/useAuth';
import { GRID_SPACING } from 'src/store/constants';
import { ComponentBlock } from 'src/ui-component/ComponentBlock';
import { AnimatedDiv } from '../_home/view/home-view';
import { useEffect, useState } from 'react';
import { UserProfile } from 'src/types/user-profile';
import { fetchPost } from 'src/utils/customFetch';
import { UserProps } from './sign-up-centered-view';

const Mypage = () => {
  const theme = useTheme();
  const showPassword = useBoolean();
  const { user } = useAuth();
  const [userInfo, setUserInfo] = useState<UserProps>();

  const searchUserInfo = async () => {
    const res = await fetchPost('/auth/searchUserInfo', user?.id);
    setUserInfo(res.data);
  };
  useEffect(() => {
    searchUserInfo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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
        {user && (
          <Grid container padding={3} spacing={2} borderRadius={3}>
            <Grid item xs={12}>
              <Grid container>
                <Grid item xs={12}>
                  <ComponentBlock
                    title="내 정보"
                    sx={{ background: `${theme.palette.background.default}` }}
                    borderRadius={3}
                  >
                    <Grid container spacing={GRID_SPACING}>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          disabled
                          fullWidth
                          size="small"
                          label="아이디"
                          value={userInfo?.id}
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            readOnly: true,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="이름"
                          value={userInfo?.name}
                          InputLabelProps={{
                            shrink: true,
                          }}
                        />
                      </Grid>

                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="닉네임"
                          value={userInfo?.nickname}
                          InputLabelProps={{
                            shrink: true,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="이메일"
                          value={userInfo?.email}
                          InputLabelProps={{
                            shrink: true,
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="연락처"
                          value={userInfo?.telephone}
                          InputLabelProps={{
                            shrink: true,
                          }}
                        />
                      </Grid>
                      {/* <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="현재 비밀번호"
                          placeholder="현재 비밀번호를 입력해주세요."
                          type={showPassword.value ? 'text' : 'password'}
                          value={user.nowPwd}
                          onChange={(e) => setUserInfo({ ...userInfo, nowPwd: e.target.value })}
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={showPassword.onToggle} edge="end">
                                  <Iconify
                                    icon={
                                      showPassword.value
                                        ? 'solar:eye-outline'
                                        : 'solar:eye-closed-outline'
                                    }
                                  />
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="새 비밀번호"
                          placeholder="변경하실 새 비밀번호를 입력해주세요."
                          type={showPassword.value ? 'text' : 'password'}
                          value={userInfo.newPwd}
                          onChange={(e) => setUserInfo({ ...userInfo, newPwd: e.target.value })}
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={showPassword.onToggle} edge="end">
                                  <Iconify
                                    icon={
                                      showPassword.value
                                        ? 'solar:eye-outline'
                                        : 'solar:eye-closed-outline'
                                    }
                                  />
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="새 비밀번호 확인"
                          placeholder="새 비밀번호를 다시 한번 입력해주세요."
                          type={showPassword.value ? 'text' : 'password'}
                          value={userInfo.checkNewPwd}
                          onChange={(e) =>
                            setUserInfo({ ...userInfo, checkNewPwd: e.target.value })
                          }
                          InputLabelProps={{
                            shrink: true,
                          }}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton onClick={showPassword.onToggle} edge="end">
                                  <Iconify
                                    icon={
                                      showPassword.value
                                        ? 'solar:eye-outline'
                                        : 'solar:eye-closed-outline'
                                    }
                                  />
                                </IconButton>
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid> */}
                      <Grid item xs={12}>
                        <Button fullWidth variant="contained">
                          정보 수정
                        </Button>
                      </Grid>
                    </Grid>
                  </ComponentBlock>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        )}
      </Box>
    </AnimatedDiv>
  );
};
export default Mypage;
