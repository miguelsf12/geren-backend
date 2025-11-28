import mongoose from "mongoose";
const { Schema } = mongoose;

const UserSchema = new Schema({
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

module.exports = UserSchema;
