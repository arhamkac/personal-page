import { Schema, model, models } from "mongoose";

const StickerSchema = new Schema({
  kind: String, id: String, emoji: String,
  x: Number, y: Number, width: Number,
}, { _id: false });

const TextStyleSchema = new Schema({
  fontSize: Number, fontFamily: String, fill: String, fontStyle: String,
}, { _id: false });

const LetterSchema = new Schema({
  content:     { type: String, required: true },
  stickers:    [StickerSchema],
  textStyle:   TextStyleSchema,
  theme:         { type: String, default: "paper" },
  envelopeStyle:   { type: String, default: "classic" },
  envStickers:     [StickerSchema],
  recipientName:   { type: String, default: "" },
  paddingLeft:     { type: Number, default: 56 },
  isAnonymous: { type: Boolean, default: false },
  isPublic:    { type: Boolean, default: true },
  createdAt:   { type: Date, default: Date.now },
});

if (process.env.NODE_ENV !== "production") delete models["Letter"];
export default models.Letter || model("Letter", LetterSchema);
