import express from "express";
import { getUserDetailsController } from "../controllers/accountController.js";
import { authMiddleware } from "../middleware/authMiddleWare.js";
const router = express.Router();

router.use(authMiddleware);
router.get("/getUserDetails", getUserDetailsController);

export default router;
