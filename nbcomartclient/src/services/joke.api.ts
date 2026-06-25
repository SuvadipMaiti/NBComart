import { GetJokesTopicwiseParamsType, GetJokeTopicsParamsType } from '@/types/joke.types';
import api from './api';


// ================= GET JOKE TOPICS =================

export const getJokeTopicsApi = async ({
  page = 1,
  limit = 10,
  search = '',
  sort = '-updatedAt',
}: GetJokeTopicsParamsType = {}) => {
  const response = await api.get('/joke/topic', {
    params: {
      page: page,
      limit: limit,
      search: search,
      sort: sort,
    },
  });

  return response.data;
};

// ================= GET JOKE TOPIC =================

export const getJokeTopicApi = async ({
  topicId,
}: {
  topicId:string;
}) => {
  const response = await api.get(`/joke/topic/find/${topicId}`);

  return response.data;
};

// ================= GET JOKES TOPICWISE =================

export const getJokesTopicwiseApi = async (
  _id: string,
  {
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetJokesTopicwiseParamsType = {},
) => {
  const response = await api.get(
    `/joke/list/topic/${_id}`,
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

// ================= CREATE JOKE TOPIC =================

export const createJokeTopicApi = async (data: {
  title: string;
  description: string;
  imagelink: string;
  adTitle?: string;
  adDescription?: string;
  adLink?: string;
}) => {
  const response = await api.post(
    '/joke/topic',
    data,
  );

  return response.data;
};

// ================= UPDATE JOKE TOPIC =================

export const updateJokeTopicApi = async (data: {
  _id: string;
  title: string;
  description: string;
  imagelink: string;
  adTitle?: string;
  adDescription?: string;
  adLink?: string;
}) => {
  const response = await api.put(
    `/joke/topic/${data?._id}`,
    data,
  );

  return response.data;
};

// ================= CREATE JOKE =================

export const createJokeApi = async (data: {
  _id: string;
  joke: string;
}) => {
  const response = await api.post(
    '/joke',
    data,
  );

  return response.data;
};

// ================= LIKE / UNLIKE JOKE =================

export const jokeLikeApi = async (
  _id: string,
) => {
  const response = await api.put(
    `/joke/like/${_id}`,
  );

  return response.data;
};

// ================= DELETE JOKE =================

export const deleteJokeApi = async (
  _id: string,
) => {
  const response = await api.delete(
    `/joke/${_id}`,
  );

  return response.data;
};

// ================= DELETE JOKE TOPIC =================

export const deleteJokeTopicApi = async (
  _id: string,
) => {
  const response = await api.delete(
    `/joke/topic/${_id}`,
  );

  return response.data;
};