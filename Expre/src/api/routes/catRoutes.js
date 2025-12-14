import { createThumbnail } from "../../middlewares.js";
import express from "express";
import multer from "multer";
import {
  catListGet,
  catGet,
  catPost,
  catPut,
  catDelete,
} from "../controllers/catController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.get("/", catListGet);
router.get("/:id", catGet);

router.post(
  "/",
  upload.single("file"),
  createThumbnail,
  catPost
);

router.put("/:id", catPut);
router.delete("/:id", catDelete);

export default router;
