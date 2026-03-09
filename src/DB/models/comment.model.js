import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";
import { UserModel } from "./user.model.js";
import { PostModel } from "./post.model.js";
export const CommentModel = sequelize.define("Comment", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: UserModel,
            key: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    },
    postId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: PostModel,
            key: "id",
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
    },
    
},{ 
    timestamps: true,
    tableName: "comments",
    paranoid : true
});
UserModel.hasMany(CommentModel, { foreignKey: "userId" });
CommentModel.belongsTo(UserModel, { foreignKey: "userId" });

PostModel.hasMany(CommentModel, { foreignKey: "postId" });
CommentModel.belongsTo(PostModel, { foreignKey: "postId" });