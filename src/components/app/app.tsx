import { AppHeader, IngredientDetails, Modal, OrderInfo } from '@components';
import {
  ConstructorPage,
  Feed,
  ForgotPassword,
  Login,
  NotFound404,
  Profile,
  ProfileOrders,
  Register,
  ResetPassword,
} from '@pages';
import { selectIngredientsState, selectUser } from '@selectors';
import { getIngredients } from '@slices/ingredientsSlice';
import { authChecked, getUser } from '@slices/userSlice';
import { Preloader } from '@ui';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from '@services/store';
import { getCookie } from '@utils/cookie';

import '../../index.css';

import styles from './app.module.css';

type TLocationState = { background?: ReturnType<typeof useLocation> };
type TAuthLocationState = { from?: { pathname: string } };

const ProtectedRoute = ({
  onlyUnAuth = false,
  children,
}: {
  onlyUnAuth?: boolean;
  children: React.JSX.Element;
}): React.JSX.Element => {
  const { user, isAuthChecked } = useSelector(selectUser);
  const location = useLocation();
  const state = location.state as TAuthLocationState | null;
  if (!isAuthChecked) return <Preloader />;
  if (onlyUnAuth && user) return <Navigate to={state?.from?.pathname ?? '/'} replace />;
  if (!onlyUnAuth && !user)
    return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
};

const App = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector(selectIngredientsState);
  const { isAuthChecked } = useSelector(selectUser);
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as TLocationState | null;
  const background = state?.background;

  useEffect(() => {
    void dispatch(getIngredients());
  }, [dispatch]);
  useEffect(() => {
    if (getCookie('accessToken')) void dispatch(getUser());
    else dispatch(authChecked());
  }, [dispatch]);

  if (isLoading || !isAuthChecked) return <Preloader />;
  if (error)
    return <p className={`${styles.message} text text_type_main-medium`}>{error}</p>;

  const closeModal = (): void => {
    void navigate(-1);
  };
  const routes = (
    <Routes location={background ?? location}>
      <Route path="/" element={<ConstructorPage />} />
      <Route path="/feed" element={<Feed />} />
      <Route path="/ingredients/:id" element={<IngredientDetails />} />
      <Route path="/feed/:number" element={<OrderInfo />} />
      <Route
        path="/login"
        element={
          <ProtectedRoute onlyUnAuth>
            <Login />
          </ProtectedRoute>
        }
      />
      <Route
        path="/register"
        element={
          <ProtectedRoute onlyUnAuth>
            <Register />
          </ProtectedRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <ProtectedRoute onlyUnAuth>
            <ForgotPassword />
          </ProtectedRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <ProtectedRoute onlyUnAuth>
            <ResetPassword />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/orders"
        element={
          <ProtectedRoute>
            <ProfileOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/orders/:number"
        element={
          <ProtectedRoute>
            <OrderInfo />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound404 />} />
    </Routes>
  );

  return (
    <div className={styles.app}>
      <AppHeader />
      {routes}
      {background && (
        <Routes>
          <Route
            path="/ingredients/:id"
            element={
              <Modal title="Детали ингредиента" onClose={closeModal}>
                <IngredientDetails />
              </Modal>
            }
          />
          <Route
            path="/feed/:number"
            element={
              <Modal title="" onClose={closeModal}>
                <OrderInfo />
              </Modal>
            }
          />
          <Route
            path="/profile/orders/:number"
            element={
              <ProtectedRoute>
                <Modal title="" onClose={closeModal}>
                  <OrderInfo />
                </Modal>
              </ProtectedRoute>
            }
          />
        </Routes>
      )}
    </div>
  );
};

export default App;
