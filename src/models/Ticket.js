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
  assignedAt: {
    type: Date,
    default: null,
  },
  assignments: [
    {
      employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: true,
      },
      employeeName: {
        type: String,
        required: true,
      },
      at: {
        type: Date,
        required: true,
      },
    },
  ],
});

export default mongoose.models.Ticket ||
  mongoose.model("Ticket", ticketSchema);
