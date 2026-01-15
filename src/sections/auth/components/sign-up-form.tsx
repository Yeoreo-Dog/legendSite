import { useFormContext } from 'react-hook-form';

import LoadingButton from '@mui/lab/LoadingButton';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useBoolean } from 'src/hooks/use-boolean';

import { Grid } from '@mui/material';
import { Field } from 'src/components/hook-form';
import { Iconify } from 'src/components/iconify';
import { GRID_SPACING } from 'src/store/constants';
import { useEffect } from 'react';

// ----------------------------------------------------------------------

export function SignUpForm() {
  const showPassword = useBoolean();

  const {
    formState: { isSubmitting },
  } = useFormContext();

  return (
    <Grid container spacing={GRID_SPACING}>
      <Grid item xs={12}>
        <Field.Text size="small" name="id" label="아이디" InputLabelProps={{ shrink: true }} />
      </Grid>

      <Grid item xs={12}>
        <Field.Text
          size="small"
          name="pwd"
          label="비밀번호"
          type={showPassword.value ? 'text' : 'password'}
          InputLabelProps={{ shrink: true }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={showPassword.onToggle} edge="end">
                  <Iconify
                    icon={showPassword.value ? 'solar:eye-outline' : 'solar:eye-closed-outline'}
                  />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12}>
        <Field.Text
          size="small"
          name="confirmPwd"
          label="비밀번호 확인"
          type={showPassword.value ? 'text' : 'password'}
          InputLabelProps={{ shrink: true }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={showPassword.onToggle} edge="end">
                  <Iconify
                    icon={showPassword.value ? 'solar:eye-outline' : 'solar:eye-closed-outline'}
                  />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Grid>

      <Grid item xs={12}>
        <Field.Text size="small" name="email" label="이메일" InputLabelProps={{ shrink: true }} />
      </Grid>

      <Grid item xs={12}>
        <Field.Text size="small" name="name" label="이름" InputLabelProps={{ shrink: true }} />
      </Grid>
      <Grid item xs={12}>
        <Field.Text
          size="small"
          name="nickname"
          label="닉네임"
          InputLabelProps={{ shrink: true }}
        />
      </Grid>

      <Grid item xs={12}>
        <Field.Text
          type="telephone"
          size="small"
          name="telephone"
          label="연락처"
          InputLabelProps={{ shrink: true }}
        />
      </Grid>

      <Grid item xs={12}>
        <Field.Text
          type="recommendUser"
          size="small"
          name="recommendUser"
          label="추천인"
          InputLabelProps={{ shrink: true }}
          placeholder="없을시 비워두세요"
        />
      </Grid>
      <Grid item xs={12}>
        <LoadingButton
          fullWidth
          color="inherit"
          size="large"
          type="submit"
          variant="contained"
          loading={isSubmitting}
        >
          회원가입
        </LoadingButton>
      </Grid>
    </Grid>
  );
}
