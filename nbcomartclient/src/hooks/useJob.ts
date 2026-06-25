import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getJobListingsAction,
  getJobListingAction,
  getJobsListingwiseAction,
  createJobListingAction,
  updateJobListingAction,
  createJobResponseAction,
  jobResponseLikeAction,
  deleteJobResponseAction,
  deleteJobListingAction,
} from '@/redux/slices/jobSlice';

import {
  GetJobListingsParamsType,
  GetJobsListingwiseParamsType,
} from '@/types/job.types';

export const useJob = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const { listings, listing, jobResponses, loading, error, pagination } = useAppSelector(
    (state) => state.jobReducer,
  );

  // ================= GET JOB LISTINGS =================

  const getJobListings = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-updatedAt',
  }: GetJobListingsParamsType = {}) => {
    const res = await dispatch(
      getJobListingsAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET JOB LISTING =================

  const getJobListing = async ({
    listingId
  }: {
    listingId: string;
  }) => {
    const res = await dispatch(
      getJobListingAction({
        listingId
      }),
    ).unwrap();

    return res;
  };

  // ================= GET JOBS LISTINGWISE =================
  const getJobsListingwise = async ({
    _id,
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetJobsListingwiseParamsType) => {
    const res = await dispatch(
      getJobsListingwiseAction({
        _id,
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };
  // ================= CREATE JOB LISTING =================

  const createJobListing = async (data: {
    title: string;
    description: string;
    imagelink: string;
    adTitle?: string;
    adDescription?: string;
    adLink?: string;
  }) => {
    const res = await dispatch(createJobListingAction(data)).unwrap();

    return res;
  };

  // ================= CREATE JOB LISTING =================

  const updateJobListing = async (data: {
    _id:string;
    title: string;
    description: string;
    imagelink: string;
    adTitle?: string;
    adDescription?: string;
    adLink?: string;
  }) => {
    const res = await dispatch(updateJobListingAction(data)).unwrap();

    return res;
  };

  // ================= CREATE JOB Response =================

  const createJobResponse = async (data: { _id: string; jobResponse: string }) => {
    const res = await dispatch(createJobResponseAction(data)).unwrap();

    return res;
  };

  // ================= LIKE / UNLIKE JOB =================

  const jobResponseLike = async (_id: string) => {
    const res = await dispatch(jobResponseLikeAction(_id)).unwrap();

    return res;
  };

  // ================= DELETE JOB =================

  const deleteJobResponse = async (_id: string) => {
    const res = await dispatch(deleteJobResponseAction(_id)).unwrap();

    return res;
  };

  // ================= DELETE JOB LISTING =================

  const deleteJobListing = async (_id: string) => {
    const res = await dispatch(deleteJobListingAction(_id)).unwrap();

    return res;
  };

  return {
    listing,
    listings,
    jobResponses,
    loading,
    error,
    pagination,

    getJobListings,
    getJobListing,
    getJobsListingwise,

    createJobListing,
    updateJobListing,
    createJobResponse,

    jobResponseLike,

    deleteJobResponse,
    deleteJobListing,
  };
};
