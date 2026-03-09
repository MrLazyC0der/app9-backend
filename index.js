import express from "express";
import bootstrap from "./src/app.controller.js";
import { UserModel } from "./src/DB/models/user.model.js";
import { PostModel } from "./src/DB/models/post.model.js";
import { CommentModel } from "./src/DB/models/comment.model.js";
const app = express();
const PORT = process.env.PORT || 4500;
bootstrap(app , express );
app.listen(PORT, () => {
    console.log(`Server is running on  http://localhost:${PORT}`);
});