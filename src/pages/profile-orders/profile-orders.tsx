import { selectFeed } from '@selectors';
import { getProfileOrders } from '@slices/feedSlice';
import { ProfileOrdersUI } from '@ui-pages';
import { useEffect } from 'react';

import { useDispatch, useSelector } from '@services/store';

export const ProfileOrders = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { profileOrders: orders } = useSelector(selectFeed);

  useEffect(() => {
    void dispatch(getProfileOrders());
  }, [dispatch]);

  return <ProfileOrdersUI orders={orders} />;
};
