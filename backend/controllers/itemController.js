const fs = require("fs");
const path = require("path");
const Item = require("../models/Item");
const Claim = require("../models/Claim");

const MAX_TEXT = { title: 120, description: 2000, location: 200 };

// Escape user input before using it inside a $regex (prevents regex injection / ReDoS)
const escapeRegex = (str) => String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Delete an uploaded image from disk (ignore errors, e.g. already gone)
function removeImageFile(imagePath) {
  if (!imagePath) return;
  const file = path.join(__dirname, "..", imagePath);
  fs.unlink(file, () => {});
}

function tooLong(body) {
  for (const [field, max] of Object.entries(MAX_TEXT)) {
    if (body[field] && String(body[field]).length > max) return `${field} must be at most ${max} characters`;
  }
  return null;
}

// POST /api/items  (report a lost or found item)
exports.createItem = async (req, res) => {
  try {
    const { title, description, category, status, location, date } = req.body;

    const fail = (code, message) => {
      if (req.file) removeImageFile(`/uploads/${req.file.filename}`);
      return res.status(code).json({ message });
    };

    if (!title || !description || !category || !status || !location || !date) {
      return fail(400, "All fields except image are required");
    }
    if (!["Lost", "Found"].includes(status)) {
      return fail(400, "Status must be 'Lost' or 'Found'");
    }
    const lengthError = tooLong(req.body);
    if (lengthError) return fail(400, lengthError);

    const item = await Item.create({
      title,
      description,
      category,
      status,
      location,
      date,
      user: req.user._id,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    res.status(201).json({ item });
  } catch (err) {
    if (req.file) removeImageFile(`/uploads/${req.file.filename}`);
    const code = err.name === "ValidationError" ? 400 : 500;
    res.status(code).json({ message: "Could not create report", error: err.message });
  }
};

// GET /api/items  (public search + filter, only approved & non-claimed by default)
exports.getItems = async (req, res) => {
  try {
    const { keyword, category, location, status, date, includeClaimed } = req.query;

    const query = { approvalStatus: "approved" };

    if (keyword) {
      query.$or = [
        { title: { $regex: escapeRegex(keyword), $options: "i" } },
        { description: { $regex: escapeRegex(keyword), $options: "i" } },
      ];
    }
    if (category) query.category = category;
    if (location) query.location = { $regex: escapeRegex(location), $options: "i" };
    if (status && ["Lost", "Found"].includes(status)) query.status = status;
    if (date) {
      const start = new Date(date);
      const end = new Date(date);
      end.setDate(end.getDate() + 1);
      query.date = { $gte: start, $lt: end };
    }
    if (!includeClaimed || includeClaimed === "false") {
      query.itemStatus = "open";
    }

    // Only the reporter's name is public; contact details are released after a claim is approved
    const items = await Item.find(query)
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json({ count: items.length, items });
  } catch (err) {
    res.status(500).json({ message: "Search failed", error: err.message });
  }
};

// GET /api/items/mine  (logged-in user's own reports)
exports.getMyItems = async (req, res) => {
  try {
    const items = await Item.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ count: items.length, items });
  } catch (err) {
    res.status(500).json({ message: "Could not fetch your reports", error: err.message });
  }
};

// GET /api/items/:id
exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("user", "name email phone");
    if (!item) return res.status(404).json({ message: "Item not found" });

    const isOwner = item.user && item.user._id.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    // Pending / rejected reports are only visible to their owner and admins
    if (item.approvalStatus !== "approved" && !isOwner && !isAdmin) {
      return res.status(404).json({ message: "Item not found" });
    }
    // Contact details are only for the owner and admins
    if (!isOwner && !isAdmin) {
      item.user = { _id: item.user._id, name: item.user.name };
    }
    res.json({ item });
  } catch (err) {
    res.status(500).json({ message: "Could not fetch item", error: err.message });
  }
};

// PATCH /api/items/:id  (owner can edit their own report while pending)
exports.updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit your own reports" });
    }

    if (item.itemStatus === "claimed") {
      return res.status(400).json({ message: "Resolved reports can no longer be edited" });
    }
    const lengthError = tooLong(req.body);
    if (lengthError) return res.status(400).json({ message: lengthError });

    const editableFields = ["title", "description", "category", "location", "date"];
    editableFields.forEach((field) => {
      if (req.body[field] !== undefined) item[field] = req.body[field];
    });
    if (req.file) {
      removeImageFile(item.image);
      item.image = `/uploads/${req.file.filename}`;
    }

    // Any edit sends it back for re-approval to keep moderation meaningful
    item.approvalStatus = "pending";
    await item.save();

    res.json({ item });
  } catch (err) {
    res.status(500).json({ message: "Update failed", error: err.message });
  }
};

// DELETE /api/items/:id  (owner can remove their own report)
exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "You can only delete your own reports" });
    }

    await Claim.deleteMany({ item: item._id });
    removeImageFile(item.image);
    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
};

// PATCH /api/items/:id/claim  (owner marks their item as claimed/resolved)
exports.markClaimed = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    if (item.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only the reporter or an admin can mark this claimed" });
    }

    if (item.approvalStatus !== "approved") {
      return res.status(400).json({ message: "Only approved reports can be marked as claimed" });
    }

    item.itemStatus = "claimed";
    await item.save();

    res.json({ item });
  } catch (err) {
    res.status(500).json({ message: "Could not update item status", error: err.message });
  }
};
