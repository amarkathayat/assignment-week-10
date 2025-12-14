import express from "express";
import {
  userListGet,
  userGet,
  userPost,
  userPut,
  userDelete,
} from "../controllers/userController.js";

const router = express.Router();

router.get("/", userListGet);
router.get("/:id", userGet);
router.post("/", userPost);
router.put("/:id", userPut);
router.delete("/:id", userDelete);

export default router;
