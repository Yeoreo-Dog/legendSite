import { z as zod } from 'zod';

// ----------------------------------------------------------------------

export type SignInSchemaType = zod.infer<typeof SignInSchema>;

export const SignInSchema = zod.object({
  id: zod.string().min(1, { message: '아이디는 필수 입력값입니다.' }),
  pwd: zod.string().min(1, { message: '비밀번호는 필수 입력값입니다.' }),
});

// ----------------------------------------------------------------------

export type SignUpSchemaType = zod.infer<typeof SignUpSchema>;

export const SignUpSchema = zod
  .object({
    name: zod.string().min(1, { message: '이름은 필수 입력값입니다.' }),
    email: zod
      .string()
      .min(1, { message: '이메일은 필수 입력값입니다.' })
      .email({ message: '유효한 이메일 형식을 입력해주세요.' }),
    id: zod.string().min(1, { message: '아이디는 필수 입력값입니다.' }),
    pwd: zod.string().min(1, { message: '비밀번호는 필수 입력값입니다.' }),
    confirmPwd: zod.string().min(1, { message: '비밀번호 확인은 필수 입력값입니다.' }),
    nickname: zod.string().min(1, { message: '닉네임은 필수 입력값입니다.' }),
    telephone: zod
      .string()
      .min(13, '연락처는 11자리여야 합니다')
      .max(13, '연락처는 11자리여야 합니다'),
  })
  .refine((data) => data.pwd === data.confirmPwd, {
    message: '비밀번호가 일치하지 않습니다.',
    path: ['confirmPwd'],
  });

// ----------------------------------------------------------------------

export type ResetPasswordSchemaType = zod.infer<typeof ResetPasswordSchema>;

export const ResetPasswordSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
});

// ----------------------------------------------------------------------

export type UpdatePasswordSchemaType = zod.infer<typeof UpdatePasswordSchema>;

export const UpdatePasswordSchema = zod
  .object({
    code: zod
      .string()
      .min(1, { message: 'Code is required!' })
      .min(6, { message: 'Code must be at least 6 characters!' }),
    email: zod
      .string()
      .min(1, { message: 'Email is required!' })
      .email({ message: 'Email must be a valid email address!' }),
    password: zod
      .string()
      .min(1, { message: 'Password is required!' })
      .min(6, { message: 'Password must be at least 6 characters!' }),
    confirmPassword: zod.string().min(1, { message: 'Confirm password is required!' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match!',
    path: ['confirmPassword'],
  });

// ----------------------------------------------------------------------

export type VerifySchemaType = zod.infer<typeof VerifySchema>;

export const VerifySchema = zod.object({
  code: zod
    .string()
    .min(1, { message: 'Code is required!' })
    .min(6, { message: 'Code must be at least 6 characters!' }),
});
