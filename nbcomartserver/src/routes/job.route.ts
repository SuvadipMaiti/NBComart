import express from 'express';

import jobController from '../controllers/job.controller';

import { protect } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================

// GET JOB LISTINGS
router.get('/listing', jobController.getJobListings);

// GET SINGLE JOB LISTING
router.get('/listing/find/:listingId', jobController.getJobListing);

// GET  JOBS LISTING WISE
router.get('/list/listing/:_id', jobController.getJobResponsesListingwise);

//# ================= USER ROUTES =================
// CREATE JOB LISTING
router.post('/listing',protect,upload('listings').none(),jobController.createListing);

// UPDATE JOB LISTING
router.put('/listing/:_id',protect,upload('listings').none(),jobController.updateListing);

// CREATE JOB Response
router.post('/response',protect,upload('jobs').none(),jobController.createJobResponse);

// LIKE / UNLIKE JOB Response
router.put('/response/like/:_id',protect,jobController.jobResponseLike);

// DELETE JOB  Response
router.delete('/response/:_id',protect,jobController.deleteJobResponse);

// DELETE JOB LISTING
router.delete('/listing/:_id',protect,jobController.deleteJobListing);

export default router;