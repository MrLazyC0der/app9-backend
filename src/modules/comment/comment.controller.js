import { Router } from "express";
import * as commentService from "./comment.service.js"
const router = Router();

router.post("/" ,commentService.comments);
router.patch("/:commentId" ,commentService.commentsUpdate);
router.post("/find-or-create" ,commentService.commentsCreate);
router.get("/search" ,commentService.commentsSearch);
router.get("/newest/:postId" ,commentService.commentsRecent);
router.get("/details/:id" ,commentService.commentsUser);






export default router;