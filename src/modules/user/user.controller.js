import { Router } from "express";
import * as userService from "./user.service.js"
const router = Router();

router.post("/signup" , userService.signup );
router.put("/:id" , userService.updateUser );
router.get("/by-email" , userService.getUserEmail );
router.get("/:id" , userService.getUserId );



export default router;