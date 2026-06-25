import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  getShopsAction,
  getMyShopsAction,
  getShopByShopIdAction,
  createShopAction,
  updateShopAction,
  deleteShopAction,
} from '@/redux/slices/shopSlice';

export const useShop = () => {
  const dispatch = useAppDispatch();

  // get shops from redux store
  const { shops } = useAppSelector((state) => state.shopReducer);

  // ================= GET SHOPS =================
  const getShops = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }) => {
    const res = await dispatch(
      getShopsAction({ page, limit, search, sort }),
    ).unwrap();
    return res;
  };

  // ================= GET SHOPS =================
  const getMyShops = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }) => {
    const res = await dispatch(
      getMyShopsAction({ page, limit, search, sort }),
    ).unwrap();
    return res;
  };

  const getShopByShopId = async (shopId: string) => {
    const res = await dispatch(getShopByShopIdAction(shopId)).unwrap();
    return res;
  };

  // ================= CREATE SHOP =================
  const createShop = async (data: FormData) => {
    const res = await dispatch(createShopAction(data)).unwrap();
    return res;
  };

  // ================= UPDATE SHOP =================
  const updateShop = async (_id: string, data: FormData) => {
    const res = await dispatch(updateShopAction({ _id, data })).unwrap();
    return res;
  };

  // ================= DELETE SHOP =================
  const deleteShop = async (_id: string) => {
    const res = await dispatch(deleteShopAction(_id)).unwrap();
    return res;
  };

  return {
    shops,
    getShops,
    getMyShops,
    getShopByShopId,
    createShop,
    updateShop,
    deleteShop,
  };
};
