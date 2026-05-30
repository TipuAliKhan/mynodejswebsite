const mongoose = require("mongoose");

const heroSchema = new mongoose.Schema({
  superheroname: {
    type: String,
  },
  name: {
    type: String,
    required: true,
  },
  powers: {
    type: [String],
    required: true,
  }
});

const Hero = mongoose.model("Hero", heroSchema);

module.exports = Hero;