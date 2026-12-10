import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  status: {
    type: String,
    enum: ["open", "in_progress", "closed"],
    default: "open",
  },
  assignedTo: {
    type: String,
    default: null,
  },
});

export default mongoose.models.Ticket ||
  mongoose.model("Ticket", ticketSchema);
