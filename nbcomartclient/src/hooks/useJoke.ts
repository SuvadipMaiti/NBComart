import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  getJokeTopicsAction,
  getJokeTopicAction,
  getJokesTopicwiseAction,
  createJokeTopicAction,
  updateJokeTopicAction,
  createJokeAction,
  jokeLikeAction,
  deleteJokeAction,
  deleteJokeTopicAction,
} from '@/redux/slices/jokeSlice';

import {
  GetJokeTopicsParamsType,
  GetJokesTopicwiseParamsType,
} from '@/types/joke.types';

export const useJoke = () => {
  const dispatch = useAppDispatch();

  // ================= REDUX STATE =================

  const { topics, topic, jokes, loading, error, pagination } = useAppSelector(
    (state) => state.jokeReducer,
  );

  // ================= GET JOKE TOPICS =================

  const getJokeTopics = async ({
    page = 1,
    limit = 10,
    search = '',
    sort = '-updatedAt',
  }: GetJokeTopicsParamsType = {}) => {
    const res = await dispatch(
      getJokeTopicsAction({
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };

  // ================= GET JOKE TOPIC =================

  const getJokeTopic = async ({
    topicId
  }: {
    topicId: string;
  }) => {
    const res = await dispatch(
      getJokeTopicAction({
        topicId
      }),
    ).unwrap();

    return res;
  };

  // ================= GET JOKES TOPICWISE =================
  const getJokesTopicwise = async ({
    _id,
    page = 1,
    limit = 10,
    search = '',
    sort = '-createdAt',
  }: GetJokesTopicwiseParamsType) => {
    const res = await dispatch(
      getJokesTopicwiseAction({
        _id,
        page,
        limit,
        search,
        sort,
      }),
    ).unwrap();

    return res;
  };
  // ================= CREATE JOKE TOPIC =================

  const createJokeTopic = async (data: {
    title: string;
    description: string;
    imagelink: string;
    adTitle?: string;
    adDescription?: string;
    adLink?: string;
  }) => {
    const res = await dispatch(createJokeTopicAction(data)).unwrap();

    return res;
  };

  // ================= CREATE JOKE TOPIC =================

  const updateJokeTopic = async (data: {
    _id:string;
    title: string;
    description: string;
    imagelink: string;
    adTitle?: string;
    adDescription?: string;
    adLink?: string;
  }) => {
    const res = await dispatch(updateJokeTopicAction(data)).unwrap();

    return res;
  };

  // ================= CREATE JOKE =================

  const createJoke = async (data: { _id: string; joke: string }) => {
    const res = await dispatch(createJokeAction(data)).unwrap();

    return res;
  };

  // ================= LIKE / UNLIKE JOKE =================

  const jokeLike = async (_id: string) => {
    const res = await dispatch(jokeLikeAction(_id)).unwrap();

    return res;
  };

  // ================= DELETE JOKE =================

  const deleteJoke = async (_id: string) => {
    const res = await dispatch(deleteJokeAction(_id)).unwrap();

    return res;
  };

  // ================= DELETE JOKE TOPIC =================

  const deleteJokeTopic = async (_id: string) => {
    const res = await dispatch(deleteJokeTopicAction(_id)).unwrap();

    return res;
  };

  return {
    topic,
    topics,
    jokes,
    loading,
    error,
    pagination,

    getJokeTopics,
    getJokeTopic,
    getJokesTopicwise,

    createJokeTopic,
    updateJokeTopic,
    createJoke,

    jokeLike,

    deleteJoke,
    deleteJokeTopic,
  };
};
