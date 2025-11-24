import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import { createPost, getAllPosts, likePost, addComment } from "../controllers/post.controller.js";
import { singleUpload } from "../middlewares/mutler.js";

const router = express.Router();

router.route("/create").post(isAuthenticated, singleUpload, createPost);
router.route("/get").get(isAuthenticated, getAllPosts);
router.route("/:id/like").get(isAuthenticated, likePost);
router.route("/:id/comment").post(isAuthenticated, addComment);

export default router;
