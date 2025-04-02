import express from "express";
import {
	createPost,
	deletePost,
	getPosts,
	getSinglePost,
	updatePost,
} from "../controllers/postController.js";

const router = express.Router();

// Create new post
router.post("/", createPost);

// Get all posts
router.get("/", getPosts);

// Get 1 post
router.get("/:id", getSinglePost);

// Update post
router.put("/:id", updatePost);

// Delete post
router.delete("/:id", deletePost);

export default router;
