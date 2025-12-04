import mongoose from "../../db/connect";

const userSchema = new mongoose.Schema({
  clinic_name: {
    type: String,
    required: true,
  },
  cnpj: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  status: String,
});

const user = mongoose.model("users", userSchema);

export default userSchema;
