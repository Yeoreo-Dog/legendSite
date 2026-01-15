'use client';

import type { ReactElement } from 'react';

import { useEffect } from 'react';
// project imports
import { useRouter } from 'next/navigation';

import { paths } from 'src/routes/paths';

import useAuth from 'src/hooks/useAuth';

// ==============================|| AUTH GUARD ||============================== //

/**
 * Authentication guard for routes
 * @param {PropTypes.node} children children element/node
 */
const AuthGuard = ({ children }: { children: ReactElement | null }) => {
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push(paths.signIn);
    }
  }, [isLoggedIn, router, user]);

  return children;
};

export default AuthGuard;
