import express from "express";
import { getStaff, addStaff } from "../controllers/staffController.js";

const router = express.Router();

// /api/staff
router.get("/", getStaff);
router.post("/", addStaff);

export default router;
