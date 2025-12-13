import express from "express";
import {
  getSweets,
  addSweet,
  deleteSweet,
  updateSweet
} from "../controllers/sweetController.js";

const router = express.Router();

router.get("/", getSweets);        // GET all
router.post("/", addSweet);        // ADD
router.delete("/:id", deleteSweet); // DELETE
router.put("/:id", updateSweet);    // UPDATE

export default router;
