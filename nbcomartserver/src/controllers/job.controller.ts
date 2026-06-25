import { Request, Response } from 'express';
import { SortOrder } from 'mongoose';

import Job from '../modules/job.model';
import JobListing from '../modules/job.model'; 

import { asyncHandler } from '../utils/asyncHandler';
import { ApiError } from '../utils/apiError';
import { ApiResponse } from '../utils/apiResponse';

import {
  createJobResponseSchema,
  createListingSchema,
  jobQuerySchema,
} from '../validations/job.validation';
import { generateSlugId } from '../utils/generateSlugId';

//# ================= CREATE LISTING =================
export const createListing = asyncHandler(async (req: Request, res: Response) => {

  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  const parsed = createListingSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { title, description,imagelink, adTitle, adDescription, adLink } = parsed.data;
  const listingId = generateSlugId('nbt', title);

  try {
    const listing = await Job.create({
      listingId,
      title,
      description,
      imagelink,
      adTitle,
      adDescription,
      adLink,
      jobResponses: [],
      createdBy: req.user._id,
    });

    return res.status(201).json(new ApiResponse(201, 'Listing created', listing));
  } catch (error) {
    throw new ApiError(401, 'Listing not created');
  }
});


//# ================= UPDATE LISTING =================
export const updateListing = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  const listingIdParam = req.params._id;

  const parsed = createListingSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', ')
    );
  }

  const { title, description, imagelink, adTitle, adDescription, adLink } = parsed.data;

  // OPTIONAL: regenerate slug if title changed
  const newListingId = generateSlugId('nbt', title);
  const listingCheck = await Job.findOne({ _id: listingIdParam});
  if(listingCheck?.createdBy.toString() !== req.user._id.toString()) {
    throw new ApiError(403, 'Forbidden');
  }
  // FIND and UPDATE
  const updatedListing = await Job.findOneAndUpdate(
    {
      _id: listingIdParam,
      createdBy: req.user._id, 
    },
    {
      title,
      description,
      imagelink,
      listingId: newListingId,
      adTitle,
      adDescription,
      adLink,
    },
    {
      new: true, // return updated doc
      runValidators: true,
    }
  );

  if (!updatedListing) {
    throw new ApiError(404, 'Listing not found or not authorized');
  }

  return res
    .status(200)
    .json(new ApiResponse(200, 'Listing updated successfully', updatedListing));
});

//# ================= GET ALL LISTINGS =================
export const getJobListings = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = jobQuerySchema.safeParse(req.query);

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

    const listings = await Job.find(filter)
      .populate('createdBy', 'name _id username avatar')
      .sort(sortOption)
      .skip(skip)
      .limit(safeLimit);
    const total = await Job.countDocuments(filter);
    return res.status(200).json(
      new ApiResponse(200, 'Listings fetched', {
        listings,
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

//# ================= GET LISTING BY listingId =================
export const getJobListing = asyncHandler(
  async (req: Request, res: Response) => {
    const { listingId } = req.params;

    if (!listingId || typeof listingId !== 'string') {
      throw new ApiError(400, 'listingId is required');
    }
    const listing = await JobListing.findOne({
      listingId: listingId.toLowerCase().trim(),
    }).populate('createdBy', 'name _id username avatar');

    if (!listing) {
      throw new ApiError(404, 'Listing not found');
    }

    return res.status(200).json(
      new ApiResponse(200, 'Listing fetched', {
        listing,
      }),
    );
  },
);

export const getJobResponsesListingwise = asyncHandler(
  async (req: Request, res: Response) => {
    const parsed = jobQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      throw new ApiError(
        400,
        parsed.error.issues.map((e) => e.message).join(', '),
      );
    }
    const { page, limit, search, sort } = parsed.data;

    const safeLimit = Math.min(limit, 100);
    const skip = (page - 1) * safeLimit;

    // ================= FETCH LISTING =================
    const listing = await Job.findById(req.params._id)
      .populate('createdBy', 'name username avatar')
      .populate('jobResponses.user', 'name username avatar');

    if (!listing) {
      throw new ApiError(404, 'Listing not found');
    }
    let jobResponses = listing.jobResponses || [];

    // ================= SEARCH (on job responses) =================
    if (search?.trim()) {
      const keyword = search.trim().toLowerCase();

      jobResponses = jobResponses.filter((j) => j.jobResponse.toLowerCase().includes(keyword));
    }
    // ================= SORT =================
    const sortKey = sort || '-createdAt';
    jobResponses = jobResponses.sort((a: any, b: any) => {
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

    const total = jobResponses.length;

    const paginatedJobResponses = jobResponses.slice(skip, skip + safeLimit);

    // ================= RESPONSE =================

    return res.status(200).json(
      new ApiResponse(200, 'Listing job responses fetched', {
        listing: {
          _id: listing._id,
          title: listing.title,
          createdBy: listing.createdBy,
        },
        jobResponses: paginatedJobResponses,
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

//# ================= CREATE JOB Response =================
export const createJobResponse = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  const parsed = createJobResponseSchema.safeParse(req.body);

  if (!parsed.success) {
    throw new ApiError(
      400,
      parsed.error.issues.map((e) => e.message).join(', '),
    );
  }

  const { _id, jobResponse } = parsed.data;

  const listing = await Job.findById(_id);

  if (!listing) {
    throw new ApiError(404, 'Listing not found');
  }

  listing.jobResponses.push({
    user: req.user._id,
    jobResponse,
    likes: [],
    createdAt: new Date(),
  } as any);

  await listing.save();

  return res.status(201).json(new ApiResponse(201, 'Job Response created', listing));
});

//# ================= LIKE / UNLIKE JOB Response =================
export const jobResponseLike = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }
  try {
    const listing = await Job.findOne({
      'jobResponses._id': req.params._id,
    });

    if (!listing) {
      throw new ApiError(404, 'Job Response not found');
    }

    const jobResponse: any = listing.jobResponses.find(
      (j: any) => String(j._id) === req.params._id,
    );

    if (!jobResponse) {
      throw new ApiError(404, 'Job response not found');
    }

    const alreadyLiked = jobResponse.likes.some(
      (id: any) => String(id) === String(req.user?._id),
    );

    if (alreadyLiked) {
      jobResponse.likes = jobResponse.likes.filter(
        (id: any) => String(id) !== String(req.user?._id),
      );
    } else {
      jobResponse.likes.push(req.user._id);
    }

    await listing.save();
    return res
      .status(200)
      .json(
        new ApiResponse(
          200,
          alreadyLiked ? 'Job Response unliked' : 'Job Response liked',
          listing,
        ),
      );
  } catch (error) {
    console.log(error);
    throw new ApiError(404, 'Job Response not found');
  }
});

//# ================= DELETE JOB Response =================
export const deleteJobResponse = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user?._id) {
      throw new ApiError(401, 'Unauthorized');
    }

    const listing = await Job.findOne({
      'jobResponses._id': req.params._id,
    });

    if (!listing) {
      throw new ApiError(404, 'Job Response not found');
    }

    const jobResponse: any = listing.jobResponses.find(
      (j: any) => String(j._id) === req.params._id,
    );

    if (!jobResponse) {
      throw new ApiError(404, 'Job Response not found');
    }

    if (String(jobResponse.user) !== String(req.user._id)) {
      throw new ApiError(403, 'You can only delete your job Response');
    }

    listing.jobResponses = listing.jobResponses.filter(
      (j: any) => String(j._id) !== req.params._id,
    );

    await listing.save();

    return res.status(200).json(new ApiResponse(200, 'Job Response deleted', null));
  },
);

//# ================= DELETE LISTING =================
export const deleteJobListing = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user?._id) {
    throw new ApiError(401, 'Unauthorized');
  }

  const listing = await Job.findOneAndDelete({
    _id: req.params._id,
    createdBy: req.user._id,
  });

  if (!listing) {
    throw new ApiError(404, 'Listing not found or access denied');
  }

  return res
    .status(200)
    .json(new ApiResponse(200, 'Listing deleted successfully', null));
});

export default {
  createListing,
  updateListing,
  getJobListings,
  getJobListing,
  getJobResponsesListingwise,
  createJobResponse,
  jobResponseLike,
  deleteJobResponse,
  deleteJobListing,
};
