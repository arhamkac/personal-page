import express from "express";
import Letter from "../models/Letter.js";

const router = express.Router();

// POST /api/letters — save a letter
router.post("/", async (req, res) => {
  try {
    const { content, stickers, theme, font, isAnonymous, isPublic } = req.body;
    if (!content?.trim()) {
      return res.status(400).json({ error: "Letter content is required." });
    }
    const letter = await Letter.create({ content, stickers, theme, font, isAnonymous, isPublic });
    res.status(201).json(letter);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/letters/public — fetch public letters
router.get("/public", async (req, res) => {
  try {
    const letters = await Letter.find({ isPublic: true })
      .sort({ createdAt: -1 })
      .limit(20);
    res.json(letters);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
