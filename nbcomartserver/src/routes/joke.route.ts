import express from 'express';

import jokeController from '../controllers/joke.controller';

import { protect } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================

// GET JOKE TOPICS
router.get('/topic', jokeController.getJokeTopics);

// GET SINGLE JOKE TOPIC
router.get('/topic/find/:topicId', jokeController.getJokeTopic);

// GET  JOKES TOPIC WISE
router.get('/list/topic/:_id', jokeController.getJokesTopicwise);

//# ================= USER ROUTES =================
// CREATE JOKE TOPIC
router.post('/topic',protect,upload('topics').none(),jokeController.createTopic);

// UPDATE JOKE TOPIC
router.put('/topic/:_id',protect,upload('topics').none(),jokeController.updateTopic);

// CREATE JOKE 
router.post('/',protect,upload('jokes').none(),jokeController.createJoke);

// LIKE / UNLIKE JOKE
router.put('/like/:_id',protect,jokeController.jokeLike);

// DELETE JOKE 
router.delete('/:_id',protect,jokeController.deleteJoke);

// DELETE JOKE TOPIC
router.delete('/topic/:_id',protect,jokeController.deleteJokeTopic);

export default router;