const mongoose = require("mongoose");

// Rejects malformed ids with a 400 instead of letting Mongoose throw a 500 CastError.
// Usage: router.get("/:id", validateObjectId("id"), handler)
module.exports = (...params) => (req, res, next) => {
  for (const p of params) {
    if (!mongoose.isValidObjectId(req.params[p])) {
      return res.status(400).json({ message: "Invalid id" });
    }
  }
  next();
};
