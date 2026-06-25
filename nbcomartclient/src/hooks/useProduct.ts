import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  getProductsByShopIdAction,
  getProductsAction,
  getProductByProductIdAction,
  createProductAction,
  updateProductAction,
  deleteProductAction,
} from '@/redux/slices/productSlice';
import { GetProductsByShopIdParamsType, GetProductsParamsType } from '@/types/product.types';


export const useProduct = () => {
  const dispatch = useAppDispatch();

  // get products from redux store
  const { products } = useAppSelector((state) => state.productReducer);

  // ================= GET PRODUCTS lIST =================
  const getProducts = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
    category = '',
    minPrice = 0,
    maxPrice = 0,
    color = '',
    size = '',
    weight = 0,
    unit = '',
  }: GetProductsParamsType) => {
    const res = await dispatch(
      getProductsAction({ page, limit, search, sort, category, minPrice, maxPrice, color, size, weight, unit}),
    ).unwrap();
    return res;
  };

  // ================= GET PRODUCT =================
  const getProductsByShopId = async ({
    shopId,
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetProductsByShopIdParamsType) => {
    const res = await dispatch(
      getProductsByShopIdAction({ shopId, page, limit, search, sort }),
    ).unwrap();
    return res;
  };

  // ================= GET PRODUCTS =================
  const getProductByProductId = async (productId: string) => {
    const res = await dispatch(getProductByProductIdAction(productId)).unwrap();
    return res;
  };

  // ================= CREATE PRODUCT =================
  const createProduct = async (data: FormData) => {
    const res = await dispatch(createProductAction(data)).unwrap();
    return res;
  };

  // ================= UPDATE PRODUCT =================
  const updateProduct = async (_id: string, data: FormData) => {
    const res = await dispatch(updateProductAction({ _id, data })).unwrap();
    return res;
  };

  // ================= DELETE PRODUCT =================
  const deleteProduct = async (_id: string) => {
    const res = await dispatch(deleteProductAction(_id)).unwrap();
    return res;
  };

  return {
    products,
    getProducts,
    getProductsByShopId,
    getProductByProductId,
    createProduct,
    updateProduct,
    deleteProduct,
  };
};
