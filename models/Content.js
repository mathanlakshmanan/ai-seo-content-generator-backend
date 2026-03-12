const mongoose = require("mongoose");

const ContentSchema = new mongoose.Schema({
  keyword: String,
  type: String,
  result: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Content", ContentSchema);