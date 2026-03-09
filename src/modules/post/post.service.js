import { PostModel } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { CommentModel } from "../../DB/models/comment.model.js";
import { sequelize } from "../../DB/connection.js"; // adjust path as needed

export const createPost = async (req, res) => {
    try {
        const { title, content, userId } = req.body;
        if (!title || !content || !userId)
            return res.status(400).json({ success: false, message: "All fields are required" });
        const post = new PostModel({ title, content, userId });
        await post.save();
        return res.status(201).json({ success: true, post });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;
        const post = await PostModel.findByPk(postId);
        if (!post)
            return res.status(404).json({ message: "Post not found" });
        if (post.userId !== parseInt(userId))
            return res.status(401).json({ success: false, message: "You are not authorized to delete this post." });
        await post.destroy();
        return res.status(200).json({ success: true, message: "Post deleted successfully" });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
};

export const detailsPost = async (req, res) => {
    try {
        const posts = await PostModel.findAll({
            attributes: ["id", "title"],
            include: [
                { model: UserModel, attributes: ["id", "name"] },
                { model: CommentModel, attributes: ["id", "content"] }
            ]
        });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

export const commentCountPost = async (req, res) => {
    try {
        const posts = await PostModel.findAll({
            attributes: ["id", "title",
                [sequelize.fn("COUNT", sequelize.col("Comments.id")), "commentCount"]
            ],
            include: [{ model: CommentModel, attributes: [] }],
            group: ["Post.id"]
        });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};