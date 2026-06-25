import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  imageCompressorAction,
} from '@/redux/slices/toolSlice';

export const useTool = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const {
    loading,
    error,
  } = useAppSelector(
    (state) => state.toolReducer,
  );

  // ================= IMAGE COMPRESSOR =================

  const imageCompressor = async (
    data: FormData,
  ) => {
    const res = await dispatch(
      imageCompressorAction(
        data,
      ),
    ).unwrap();

    return res;
  };

  return {
    loading,
    error,

    imageCompressor,
  };
};