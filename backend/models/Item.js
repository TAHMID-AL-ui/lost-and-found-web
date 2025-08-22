// models/Item.js
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  description: String,
  type: { type: String, enum: ["lost", "found"], required: true },
  dateLost: Date,
  dateFound: Date,
  location: String,
  image: String, // <-- add this line for uploaded image
  claimedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

module.exports = mongoose.model("Item", itemSchema);
