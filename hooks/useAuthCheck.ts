import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';
import { tokenStorage } from '../utils/tokenStorage';

export const useAuthCheck = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      const token = await tokenStorage.getToken();
      if (token) {
        // Token exists, user is authenticated
        dispatch(login({ id: '1' }));
      }
    };

    checkAuth();
  }, [dispatch]);
};