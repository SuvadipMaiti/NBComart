import { GetJobsListingwiseParamsType, GetJobListingsParamsType } from '@/types/job.types';
import api from './api';


// ================= GET JOB LISTINGS =================

export const getJobListingsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-updatedAt',
}: GetJobListingsParamsType = {}) => {
  const response = await api.get('/job/listing', {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });

  return response.data;
};

// ================= GET JOB LISTING =================

export const getJobListingApi = async ({
  listingId,
}: {
  listingId:string;
}) => {
  const response = await api.get(`/job/listing/find/${listingId}`);

  return response.data;
};

// ================= GET JOBS LISTINGWISE =================

export const getJobsListingwiseApi = async (
  _id: string,
  {
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetJobsListingwiseParamsType = {},
) => {
  const response = await api.get(
    `/job/list/listing/${_id}`,
    {
      params: {
        page,
        limit,
        search,
        sort,
      },
    },
  );

  return response.data;
};

// ================= CREATE JOB LISTING =================

export const createJobListingApi = async (data: {
  title: string;
  description: string;
  imagelink: string;
  adTitle?: string;
  adDescription?: string;
  adLink?: string;
}) => {
  const response = await api.post(
    '/job/listing',
    data,
  );

  return response.data;
};

// ================= UPDATE JOB LISTING =================

export const updateJobListingApi = async (data: {
  _id: string;
  title: string;
  description: string;
  imagelink: string;
  adTitle?: string;
  adDescription?: string;
  adLink?: string;
}) => {
  const response = await api.put(
    `/job/listing/${data?._id}`,
    data,
  );

  return response.data;
};

// ================= CREATE JOB Response =================

export const createJobResponseApi = async (data: {
  _id: string;
  jobResponse: string;
}) => {
  const response = await api.post(
    '/job/response',
    data,
  );

  return response.data;
};

// ================= LIKE / UNLIKE JOB Response =================

export const jobResponseLikeApi = async (
  _id: string,
) => {
  const response = await api.put(
    `/job/response/like/${_id}`,
  );

  return response.data;
};

// ================= DELETE JOB Response =================

export const deleteJobResponseApi = async (
  _id: string,
) => {
  const response = await api.delete(
    `/job/response/${_id}`,
  );

  return response.data;
};

// ================= DELETE JOB LISTING =================

export const deleteJobListingApi = async (
  _id: string,
) => {
  const response = await api.delete(
    `/job/listing/${_id}`,
  );

  return response.data;
};