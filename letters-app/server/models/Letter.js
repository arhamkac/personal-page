import mongoose from "mongoose";

const stickerSchema = new mongoose.Schema({
  id: String,
  emoji: String,
  x: Number,
  y: Number,
  width: Number,
  height: Number,
});

const letterSchema = new mongoose.Schema({
  content: { type: String, required: true },
  stickers: [stickerSchema],
  theme: { type: String, default: "paper" },
  font: { type: String, default: "handwritten" },
  isAnonymous: { type: Boolean, default: false },
  isPublic: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Letter", letterSchema);
