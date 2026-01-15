'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

import { paths } from 'src/routes/paths';

import { fetchPost } from 'src/utils/customFetch';

import { Form } from 'src/components/hook-form';

import { FormHead } from './components/form-head';
import { SignUpSchema } from './components/schema';
import { SignUpForm } from './components/sign-up-form';
import { SignUpTerms } from './components/sign-up-terms';

import type { SignUpSchemaType } from './components/schema';

// ----------------------------------------------------------------------
export type UserProps = {
  id: string;
  pwd: string;
  confirmPwd: string;
  name: string;
  nickname: string;
  email: string;
  telephone: string;
  adminYn: string;
  point: number;
  recommendUser: string;
  regDate: Date;
};
export function SignUpCenteredView() {
  const router = useRouter();

  const defaultValues: UserProps = {
    id: '',
    pwd: '',
    confirmPwd: '',
    name: '',
    nickname: '',
    email: '',
    telephone: '',
    adminYn: 'N',
    point: 0,
    recommendUser: '',
    regDate: new Date(),
  };
  const methods = useForm<SignUpSchemaType>({
    resolver: zodResolver(SignUpSchema),
    defaultValues,
  });

  const { handleSubmit } = methods;

  const onSubmit = handleSubmit(async (data) => {
    console.log(data);
    await fetchPost('/auth/createUser', data);
    if (confirm('회원가입이 완료되었습니다.')) {
      router.push(paths.signIn);
    }
  });

  return (
    <>
      <FormHead
        variant="sign-up"
        title="회원가입"
        href={paths.centered.signIn}
        sx={{ mb: 4, textAlign: 'center' }}
      />

      <Form methods={methods} onSubmit={onSubmit}>
        <SignUpForm />
      </Form>

      <SignUpTerms />
    </>
  );
}
