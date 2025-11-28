// getting-started.js
const mongoose = require("mongoose");

const url = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(url);
  console.log("Conectou ao mongoose");
}

main().catch((err) => console.log(err));

module.exports = mongoose;
