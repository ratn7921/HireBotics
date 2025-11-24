import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/datauri.js";

export const createPost = async (req, res) => {
    try {
        const { content } = req.body;
        const file = req.file;
        const userId = req.id;

        if (!content && !file) {
            return res.status(400).json({
                message: "Content or image is required",
                success: false
            });
        }

        let cloudResponse;
        if (file) {
            const fileUri = getDataUri(file);
            cloudResponse = await cloudinary.uploader.upload(fileUri.content);
        }

        const post = await Post.create({
            content: content || "",
            image: cloudResponse ? cloudResponse.secure_url : "",
            user: userId
        });

        // Populate user details immediately for the frontend
        await post.populate({ path: 'user', select: 'fullname profile.profilePhoto' });

        return res.status(201).json({
            message: "Post created successfully",
            post,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .populate({
                path: 'user',
                select: 'fullname profile.profilePhoto'
            })
            .populate({
                path: 'comments.user',
                select: 'fullname profile.profilePhoto'
            });

        return res.status(200).json({
            posts,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}

export const likePost = async (req, res) => {
    try {
        const likeUserId = req.id;
        const postId = req.params.id;

        const post = await Post.findById(postId);
        if (!post) return res.status(404).json({ message: "Post not found", success: false });

        // Toggle like
        if (post.likes.includes(likeUserId)) {
            // Unlike
            await Post.findByIdAndUpdate(postId, { $pull: { likes: likeUserId } });
            return res.status(200).json({ message: "Post unliked", success: true });
        } else {
            // Like
            await Post.findByIdAndUpdate(postId, { $addToSet: { likes: likeUserId } });
            return res.status(200).json({ message: "Post liked", success: true });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error", success: false });
    }
}

export const addComment = async (req, res) => {
    try {
        const userId = req.id;
        const postId = req.params.id;
        const { text } = req.body;

        if (!text) return res.status(400).json({ message: "Comment text is required", success: false });

        const post = await Post.findById(postId);
        if (!post) return res.status(404).json({ message: "Post not found", success: false });

        const comment = {
            user: userId,
            text
        };

        post.comments.push(comment);
        await post.save();

        // Populate the new comment's user for the response
        await post.populate({
            path: 'comments.user',
            select: 'fullname profile.profilePhoto'
        });

        return res.status(201).json({
            message: "Comment added",
            comment: post.comments[post.comments.length - 1], // Return the last added comment
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error", success: false });
    }
}
