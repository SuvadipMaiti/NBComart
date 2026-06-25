import { Request, Response } from 'express';
import { SortOrder } from 'mongoose';

import Joke from '../modules/joke.model';
import JokeTopic from '../modules/joke.model'; 

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';

import {
  createJokeSchema,
  createTopicSchema,
  jokeQuerySchema,
} from '../validations/joke.validation';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE TOPIC =================
export const createTopic = asyncHandler(async (req: Request, res: Response) => {

  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  const parsed = createTopicSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { title, description,imagelink, adTitle, adDescription, adLink } = parsed.data;
  const topicId = generateSlugId('nbt', title);

  try {
    const topic = await Joke.create({
      topicId,
      title,
      description,
      imagelink,
      adTitle,
      adDescription,
      adLink,
      jokes: [],
      createdBy: req.user._id,
    });

    return res.status(201).json(new ApiResponse(201, 'Topic created', topic));
  } catch (error) {
    console.log(error);
    throw new ApiError(401, 'Topic not created');
  }
});


//# ================= UPDATE TOPIC =================
export const updateTopic = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  const topicIdParam = req.params._id;

  const parsed = createTopicSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', ')
    );
  }

  const { title, description, imagelink, adTitle, adDescription, adLink } = parsed.data;

  // OPTIONAL: regenerate slug if title changed
  const newTopicId = generateSlugId('nbt', title);
  const topicCheck = await Joke.findOne({ _id: topicIdParam});
  if(topicCheck?.createdBy.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }
  // FIND and UPDATE
  const updatedTopic = await Joke.findOneAndUpdate(
    {
      _id: topicIdParam,
      createdBy: req.user._id, 
    },
    {
      title,
      description,
      imagelink,
      topicId: newTopicId,
      adTitle,
      adDescription,
      adLink,
    },
    {
      new: true, // return updated doc
      runValidators: true,
    }
  );

  if (!updatedTopic) {
    throw new ApiError(404, 'Topic not found or not authorized');
  }

  return res
    .status(200)
    .json(new ApiResponse(200, 'Topic updated successfully', updatedTopic));
});

//# ================= GET ALL TOPICS =================
export const getJokeTopics = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = jokeQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { page, limit, search, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);

    const skip = (page - 1) * safeLimit;

    const filter: Record<string, unknown> = {};

    // ================= SEARCH =================

    if (search?.trim()) {
      filter.title = {
        $regex: search.trim(),
        $options: 'i',
      };
    }

    // ================= SORT =================

    const sortKey = sort || '-createdAt';

    const sortOption: Record<string, SortOrder> = sortKey.startsWith('-')
      ? {
          [sortKey.slice(1)]: -1,
        }
      : {
          [sortKey]: 1,
        };

    // ================= QUERY =================

    const topics = await Joke.find(filter)
      .populate('createdBy', 'name _id username avatar')
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);
    const total = await Joke.countDocuments(filter);
    return res.status(200).json(
      new ApiResponse(200, 'Topics fetched', {
        topics,
        pagination: {
          total,
          page,
          limit: safeLimit,
          pages: Math.ceil(total / safeLimit) || 1,
        },
      }),
    );
  },
);

//# ================= GET TOPIC BY topicId =================
export const getJokeTopic = asyncHandler(
  async (req: Request, res: Response) => {
    const { topicId } = req.params;

    if (!topicId || typeof topicId !== 'string') {
      throw new ApiError(400, 'topicId is required');
    }
    const topic = await JokeTopic.findOne({
      topicId: topicId.toLowerCase().trim(),
    }).populate('createdBy', 'name _id username avatar');

    if (!topic) {
      throw new ApiError(404, 'Topic not found');
    }

    return res.status(200).json(
      new ApiResponse(200, 'Topic fetched', {
        topic,
      }),
    );
  },
);

export const getJokesTopicwise = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = jokeQuerySchema.safeParse(req.query);

    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }

    const { page, limit, search, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    // ================= FETCH TOPIC =================

    const topic = await Joke.findById(req.params._id)
      .populate('createdBy', 'name username avatar')
      .populate('jokes.user', 'name username avatar');

    if (!topic) {
      throw new ApiError(404, 'Topic not found');
    }

    let jokes = topic.jokes || [];

    // ================= SEARCH (on jokes) =================

    if (search?.trim()) {
      const keyword = search.trim().toLowerCase();

      jokes = jokes.filter((j) => j.joke.toLowerCase().includes(keyword));
    }
    // ================= SORT =================
    const sortKey = sort || '-createdAt';
    jokes = jokes.sort((a: any, b: any) => {
      const field = sortKey.replace('-', '');
      const order = sortKey.startsWith('-') ? -1 : 1;

      if (field === 'likes') {
        return (b.likes?.length - a.likes?.length) * order;
      }

      return (
        (new Date(b[field]).getTime() - new Date(a[field]).getTime()) * order
      );
    });

    // ================= PAGINATION =================

    const total = jokes.length;

    const paginatedJokes = jokes.slice(skip, skip + safeLimit);

    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Topic jokes fetched', {
        topic: {
          _id: topic._id,
          title: topic.title,
          createdBy: topic.createdBy,
        },
        jokes: paginatedJokes,
        pagination: {
          total,
          page,
          limit: safeLimit,
          pages: Math.ceil(total / safeLimit) || 1,
        },
      }),
    );
  },
);

//# ================= CREATE JOKE =================
export const createJoke = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  const parsed = createJokeSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { _id, joke } = parsed.data;

  const topic = await Joke.findById(_id);

  if (!topic) {
    throw new ApiError(404, 'Topic not found');
  }

  topic.jokes.push({
    user: req.user._id,
    joke,
    likes: [],
    createdAt: new Date(),
  } as any);

  await topic.save();

  return res.status(201).json(new ApiResponse(201, 'Joke created', topic));
});

//# ================= LIKE / UNLIKE JOKE =================
export const jokeLike = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  try {
    const topic = await Joke.findOne({
      'jokes._id': req.params._id,
    });

    if (!topic) {
      throw new ApiError(404, 'Joke not found');
    }

    const joke: any = topic.jokes.find(
      (j: any) => String(j._id) === req.params._id,
    );

    if (!joke) {
      throw new ApiError(404, 'Joke not found');
    }

    const alreadyLiked = joke.likes.some(
      (id: any) => String(id) === String(req.user?._id),
    );

    if (alreadyLiked) {
      joke.likes = joke.likes.filter(
        (id: any) => String(id) !== String(req.user?._id),
      );
    } else {
      joke.likes.push(req.user._id);
    }

    await topic.save();
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          alreadyLiked ? 'Joke unliked' : 'Joke liked',
          topic,
        ),
      );
  } catch (error) {
    console.log(error);
    throw new ApiError(404, 'Joke not found');
  }
});

//# ================= DELETE JOKE =================
export const deleteJoke = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    const topic = await Joke.findOne({
      'jokes._id': req.params._id,
    });

    if (!topic) {
      throw new ApiError(404, 'Joke not found');
    }

    const joke: any = topic.jokes.find(
      (j: any) => String(j._id) === req.params._id,
    );

    if (!joke) {
      throw new ApiError(404, 'Joke not found');
    }

    if (String(joke.user) !== String(req.user._id)) {
      throw new ApiError(403, 'You can only delete your joke');
    }

    topic.jokes = topic.jokes.filter(
      (j: any) => String(j._id) !== req.params._id,
    );

    await topic.save();

    return res.status(200).json(new ApiResponse(200, 'Joke deleted', null));
  },
);

//# ================= DELETE TOPIC =================
export const deleteJokeTopic = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  const topic = await Joke.findOneAndDelete({
    _id: req.params._id,
    createdBy: req.user._id,
  });

  if (!topic) {
    throw new ApiError(404, 'Topic not found or access denied');
  }

  return res
    .status(200)
    .json(new ApiResponse(200, 'Topic deleted successfully', null));
});

export default {
  createTopic,
  updateTopic,
  getJokeTopics,
  getJokeTopic,
  getJokesTopicwise,
  createJoke,
  jokeLike,
  deleteJoke,
  deleteJokeTopic,
};
