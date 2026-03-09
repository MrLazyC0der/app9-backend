import { CommentModel } from "../../DB/models/comment.model.js";
import { PostModel } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { Op } from "sequelize";

// 1. Create bulk comments
export const comments = async (req, res) => {
    const { comments: commentsData } = req.body;
    try {
        await CommentModel.bulkCreate(commentsData);
        return res.status(201).json({ message: "comments created" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 2. Update comment by ID (owner only)
export const commentsUpdate = async (req, res) => {
    const { commentId } = req.params;
    const { userId, content } = req.body;
    try {
        const comment = await CommentModel.findByPk(commentId);
        if (!comment)
            return res.status(404).json({ message: "comment not found" });
        if (comment.userId !== parseInt(userId))
            return res.status(403).json({ message: "You are not authorized to update this comment" });
        comment.content = content;
        await comment.save();
        return res.status(200).json({ message: "Comment updated" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 3. Find or create comment
export const commentsCreate = async (req, res) => {
    const { postId, userId, content } = req.body;
    try {
        const [comment, created] = await CommentModel.findOrCreate({
            where: { postId, userId, content },
            defaults: { postId, userId, content },
        });
        return res.status(200).json({ comment, created });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 4. Search comments by word
export const commentsSearch = async (req, res) => {
    const { word } = req.query;
    try {
        const result = await CommentModel.findAndCountAll({
            where: {
                content: { [Op.like]: `%${word}%` },
            },
        });
        if (result.count === 0)
            return res.status(404).json({ message: "no comments found" });
        return res.status(200).json({ count: result.count, comments: result.rows });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 5. Get 3 most recent comments for a post
export const commentsRecent = async (req, res) => {
    const { postId } = req.params;
    try {
        const recentComments = await CommentModel.findAll({
            where: { postId },
            order: [["createdAt", "DESC"]],
            limit: 3,
            attributes: ["id", "content", "createdAt"],
        });
        return res.status(200).json(recentComments);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 6. Get comment by PK with User and Post info
export const commentsUser = async (req, res) => {
    const { id } = req.params;
    try {
        const comment = await CommentModel.findByPk(id, {
            include: [
                { model: UserModel, attributes: ["id", "name", "email"] },
                { model: PostModel, attributes: ["id", "title", "content"] },
            ],
        });
        if (!comment)
            return res.status(404).json({ message: "no comment found" });
        return res.status(200).json(comment);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};