const mongoose = require("mongoose");

async function connect() {
  try {
    await mongoose.connect("mongodb://127.0.0.1/loggin_app");
    console.log("connect sucesss");
  } catch (error) {}
}

module.exports = { connect };
