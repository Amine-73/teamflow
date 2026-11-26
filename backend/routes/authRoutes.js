import express from "express"
import { authUser,getMe,loginUser } from "../controllers/authControllers.js"
import { protectRoute } from "../middleware/protectRoute.js";


const router =express.Router()


router.post('/register',authUser);
router.post('/login',loginUser)
router.get("/me",protectRoute,getMe);

export default router;