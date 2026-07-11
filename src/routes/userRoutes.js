import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all user routes
router.use(protect);

// Get all users (admin only)
router.get("/", admin, getUsers);

// Get single user by ID
router.get("/:id", admin, getUserById);

// Update user (admin only)
router.put("/:id", admin, updateUser);

// Delete user (admin only)
router.delete("/:id", admin, deleteUser);

export default router;
