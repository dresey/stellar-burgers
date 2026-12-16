import { selectUser } from '@selectors';
import { loginUser } from '@slices/userSlice';
import { LoginUI } from '@ui-pages';
import { type SyntheticEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';

export const Login = (): React.JSX.Element => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { error } = useSelector(selectUser);

  const handleSubmit = (e: SyntheticEvent): void => {
    e.preventDefault();
    const state = location.state as { from?: { pathname?: string } } | null;
    const destination = state?.from?.pathname ?? '/';
    void dispatch(loginUser({ email, password }))
      .unwrap()
      .then(() => navigate(destination, { replace: true }));
  };

  return (
    <LoginUI
      errorText={error ?? undefined}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      handleSubmit={handleSubmit}
    />
  );
};
