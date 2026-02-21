import { Schema, model } from "mongoose";

const studentSchema = new Schema(
    {
        fullName: { type: String, required: true, trim: true },
        phone: { type: String, trim: true, unique: true },
        age: { type: Number },
        group: { type: Schema.Types.ObjectId, ref: "Group", required: true },
        createdAt: { type: Date, default: Date.now }
    },
    { timestamps: true ,
        toObject: { virtuals: true },
        toJSON: { virtuals: true }
    }
);
studentSchema.virtual("Payments", {
    ref: "Payment",
    localField: "_id",
    foreignField: "student"
})

export default model("Student", studentSchema);
