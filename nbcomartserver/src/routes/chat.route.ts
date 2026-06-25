import express from 'express';

import chatController from '../controllers/chat.controller';

import { protect } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= PUBLIC ROUTES =================


// GET USER CHAT LIST
router.get('/user/list', protect, chatController.getUserChats);
// GET SINGLE CHAT
router.get('/:_id', protect, chatController.getChat);
//# ================= USER ROUTES =================
// CREATE CHAT
router.post('/',protect,upload('chat').none(),chatController.createChat);
// SEND MESSAGE
router.post('/message',protect,upload('chat').none(),chatController.sendMessage);
// DELETE MESSAGE
router.delete('/message/:messageId',protect,chatController.deleteMessage);
// DELETE CHAT
router.delete('/:_id',protect,chatController.deleteChat);
// CHECK CHAT LIVE
router.post('/live',protect,upload('chat').none(),chatController.chatLiveCheck);

export default router;