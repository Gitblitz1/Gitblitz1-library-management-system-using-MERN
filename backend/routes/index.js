import express from "express";
import { firebaseAuth } from "../middleware/firebaseAuth.js";
import authRoutes from "./authRoutes.js";
import bookRoutes from "./bookRoutes.js";
import userRoutes from "./userRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/books", firebaseAuth, bookRoutes);
router.use("/users", firebaseAuth, userRoutes);

export default router;
