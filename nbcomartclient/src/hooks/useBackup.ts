import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getDBAction,
} from '@/redux/slices/backupSlice';



export const useBackup = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    loading,
    error,
  } = useAppSelector(
    (state) => state.sliderReducer,
  );

  // ================= GET SLIDERS =================

  const getDB = async () => {
    const res = await dispatch(
      getDBAction(),
    ).unwrap();

    return res;
  };


  return {
    loading,
    error,

    getDB,
  };
};