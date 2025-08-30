import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  userId: { type: Number, required: true }
}, { versionKey: false });

const Todo = mongoose.model("Todo", todoSchema);

export default Todo