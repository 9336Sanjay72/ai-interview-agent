const mongoose=require('mongoose')

const paymentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  planId: String,
  amount: Number,
  credits: Number,
  razorpayOrderId: {
    type: String,
    required: true,
    unique: true
},
  razorpayPaymentId: String,
  status: {
    type: String,
    enum: ["created", "paid", "failed"],
    default: "created",
  },
},{timestamps:true});

const Payment=mongoose.model("payment",paymentSchema)

module.exports=Payment