'use client';

// types

import type { KeyedObject } from 'src/types';
import type { UserProfile } from 'src/types/user-profile';
import type { JWTContextType, InitialLoginContextProps } from 'src/types/auth';

// third-party
import jwtDecode from 'jwt-decode';
// reducer - state management
import React, { useState, useEffect, useReducer, createContext } from 'react';

import { fetchGet, fetchPost } from 'src/utils/customFetch';

import accountReducer from 'src/store/accountReducer';
import { LOGIN, LOGOUT, PRE_FIX } from 'src/store/constants';

// project imports
import { LoadingScreen } from 'src/components/loading-screen';

// constant
const initialState: InitialLoginContextProps = {
  isLoggedIn: false,
  isInitialized: false,
  user: null,
};

const verifyToken: (st: string) => boolean = (serviceToken) => {
  if (!serviceToken) {
    return false;
  }
  try {
    const decoded: KeyedObject = jwtDecode(serviceToken);
    return decoded.exp > Date.now() / 1000;
  } catch {
    return false;
  }
};

export const setSession = (serviceToken?: string | null) => {
  if (serviceToken) {
    localStorage.setItem('serviceToken', serviceToken);
  } else {
    localStorage.removeItem('serviceToken');
  }
};

// ==============================|| JWT CONTEXT & PROVIDER ||============================== //
const JWTContext = createContext<JWTContextType | null>(null);

export const JWTProvider = ({ children }: { children: React.ReactElement }) => {
  const [accountState, accountDispatch] = useReducer(accountReducer, initialState);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const init = async () => {
      const serviceToken = window.localStorage.getItem('serviceToken');

      if (serviceToken && verifyToken(serviceToken)) {
        setSession(serviceToken);
        const response: any = await fetchPost('/auth/checkToken', { selectFlag: true });
        const user = response.data;
        loginSuccess(user);
      } else {
        setLoading(true);
        accountDispatch({
          type: LOGOUT,
        });
      }
    };
    init();
  }, []);

  const loginSuccess = (user: UserProfile) => {
    setLoading(true);
    accountDispatch({
      type: LOGIN,
      payload: {
        isLoggedIn: true,
        user,
      },
    });
  };

  const login = async (id: string, pwd: string) => {
    const response: any = await fetchPost('/auth/login', { id: id, pwd });
    const { serviceToken, user } = response.data;
    setSession(serviceToken);
    loginSuccess(user);
    return response;
  };

  const resetPassword = async (id: string, email: string) => {
    const response = await fetchPost('/auth/resetPwd', { id, email });
    return response;
  };

  const logout = () => {
    setSession(null);
    accountDispatch({ type: LOGOUT });
    window.location.reload();
  };

  if ((accountState.isInitialized !== undefined && !accountState.isInitialized) || !loading) {
    return <LoadingScreen />;
  }

  return (
    <JWTContext.Provider value={{ ...accountState, login, logout, resetPassword }}>
      {children}
    </JWTContext.Provider>
  );
};

export default JWTContext;
