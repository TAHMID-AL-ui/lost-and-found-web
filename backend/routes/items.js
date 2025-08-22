const express = require("express");
const router = express.Router();
const multer = require("multer");
const Item = require("../models/Item");
const authMiddleware = require("../middleware/auth");

// === Configure multer for uploads ===
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder where images are saved
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname); // unique filename
  }
});
const upload = multer({ storage });

// === POST /api/items/lost ===
router.post("/lost", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { itemName, description, dateLost, location } = req.body;
    const newItem = new Item({
      itemName,
      description,
      type: "lost",
      dateLost,
      location,
      reportedBy: req.user.id,
      image: req.file ? req.file.filename : null
    });
    await newItem.save();
    res.json({ message: "Lost item reported successfully", item: newItem });
  } catch (err) {
    res.status(500).json({ message: "Error reporting lost item" });
  }
});

// === POST /api/items/found ===
router.post("/found", authMiddleware, upload.single("image"), async (req, res) => {
  try {
    const { itemName, description, dateFound, location } = req.body;
    const newItem = new Item({
      itemName,
      description,
      type: "found",
      dateFound,
      location,
      reportedBy: req.user.id,
      image: req.file ? req.file.filename : null
    });
    await newItem.save();
    res.json({ message: "Found item reported successfully", item: newItem });
  } catch (err) {
    res.status(500).json({ message: "Error reporting found item" });
  }
});

// === GET all items ===
router.get("/", authMiddleware, async (req, res) => {
  try {
    const items = await Item.find().populate("claimedBy", "name");
    res.json({ items });
  } catch (err) {
    res.status(500).json({ message: "Error fetching items" });
  }
});

module.exports = router;
