import Employee from "../models/Employee.js";
import connectDB from "../config/db.js";

async function findAll() {
  await connectDB();
  return Employee.find();
}

async function findById(id) {
  await connectDB();
  return Employee.findById(id);
}

export default { findAll, findById };
