import express from "express";
import { protect } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import shopController from "../controllers/shop.controller";
import { upload } from '../middleware/upload.middleware';

const router = express.Router();

//# ================= SHOP MANAGEMENT =================

// CREATE SHOP
router.post(
  "/",
  protect,
  authorizeRoles("seller"),
  upload('shops').array('images', 5),
  shopController.createShop
);

//# ================= PUBLIC SHOP ROUTES =================
// GET ALL SHOPS
router.get("/", shopController.getShops);

// GET SINGLE SHOP
router.get("/:shopId",  shopController.getShopByShopId);

//# ================= SHOP OWNER OPERATIONS =================
// GET ALL SHOPS BY USER ID
router.get("/list/mine", protect, authorizeRoles("seller"), shopController.getMyShops);
// UPDATE SHOP (owner/seller logic handled in controller)
router.put("/:_id",protect,authorizeRoles("seller"),upload('shops').array('images', 5),shopController.updateShop);
router.delete("/:_id",protect,authorizeRoles("seller"),shopController.deleteShop);

export default router;