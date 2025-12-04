import mongoose from "mongoose";

const url = process.env.MONGO_URL;

async function main() {
  await mongoose.connect(url);
  console.log("Conectou ao mongoose");
}

main().catch((err) => console.log(err));

export default mongoose;
