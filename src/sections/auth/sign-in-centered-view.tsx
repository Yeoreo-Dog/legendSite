'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { paths } from 'src/routes/paths';

import useAuth from 'src/hooks/useAuth';

import { Form } from 'src/components/hook-form';

import { FormHead } from './components/form-head';
import { SignInSchema } from './components/schema';
import { SignInForm } from './components/sign-in-form';

import type { SignInSchemaType } from './components/schema';

// ----------------------------------------------------------------------

export function SignInCenteredView() {
  const { login } = useAuth();
  const defaultValues = {
    id: '',
    pwd: '',
  };

  const methods = useForm<SignInSchemaType>({
    resolver: zodResolver(SignInSchema),
    defaultValues,
  });

  const { handleSubmit } = methods;

  const onSubmit = handleSubmit(async (data) => {
    await login(data.id, data.pwd);
    window.location.href = window.location.origin;
  });

  return (
    <>
      <FormHead
        variant="sign-in"
        title="로그인"
        href={paths.centered.signUp}
        sx={{ mb: 4, textAlign: 'center' }}
      />

      <Form methods={methods} onSubmit={onSubmit}>
        <SignInForm />
      </Form>
    </>
  );
}
