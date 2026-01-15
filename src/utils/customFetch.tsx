import { paths } from 'src/routes/paths';
import { dispatch } from 'src/store';
import { setBackdrop } from 'src/store/slices/backdrop';

const BASE_URL = '/api';

export interface ResponseProps {
  result: boolean;
  responseCode: number;
  responseMsg: string;
  data: any;
}

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

const customFetch = async (path: string, options: FetchOptions) => {
  dispatch(setBackdrop(true));
  const url = `${BASE_URL}${path}`;
  const token = window.localStorage.getItem('serviceToken');

  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  };

  const res = await fetch(url, config);

  const response: any = await res.json();

  if (response.responseCode !== 200) {
    if (
      response.responseCode === 401 &&
      path !== '/auth/blogDeployLogin' &&
      document.location.href !== '/'
    ) {
      window.location.href = paths.signIn;
    } else {
      alert(response.responseMsg);
    }
    dispatch(setBackdrop(false));
    return Promise.reject();
  }
  dispatch(setBackdrop(false));
  return response;
};

export const fetchGet = (path: string, options?: FetchOptions) =>
  customFetch(path, {
    method: 'GET',
    ...options,
  });

// POST
export const fetchPost = (path: string, body: any, options?: FetchOptions) =>
  customFetch(path, {
    method: 'POST',
    body: JSON.stringify(body),
    ...options,
  });
