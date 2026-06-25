import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  getProductVariantsByProductIdAction,
  createProductVariantAction,
  updateProductVariantAction,
  deleteProductVariantAction,
} from '@/redux/slices/productVariantSlice';
import { GetProductVariantsParamsType } from '@/types/productVariant.types';



export const useProductVariant = () => {
  const dispatch = useAppDispatch();

  // get products from redux store
  const { productVariants } = useAppSelector(
    (state) => state.productVariantReducer
  );

  // ================= GET PRODUCT VariantS =================
  const getProductVariantsByProductId = async (
    {
      productId,
      page = 1,
      limit = 10,
      search = '',
      sort = '-createdAt',
    }: GetProductVariantsParamsType
  ) => {
    const res = await dispatch(getProductVariantsByProductIdAction({
      productId,
      page,
      limit,
      search,
      sort,
    })).unwrap();
    return res;
  };  

  // ================= CREATE PRODUCT =================
  const createProductVariant = async (data: FormData) => {
    const res = await dispatch(createProductVariantAction(data)).unwrap();
    return res;
  };

  // ================= UPDATE PRODUCT =================
  const updateProductVariant = async (_id: string, data: FormData) => {
    const res = await dispatch(updateProductVariantAction({ _id, data })).unwrap();
    return res;
  };

  // ================= DELETE PRODUCT =================
  const deleteProductVariant = async (_id: string) => {
    const res = await dispatch(deleteProductVariantAction(_id)).unwrap();
    return res;
  };

  return {
    productVariants,
    getProductVariantsByProductId,
    createProductVariant,
    updateProductVariant,
    deleteProductVariant,
  };
};
