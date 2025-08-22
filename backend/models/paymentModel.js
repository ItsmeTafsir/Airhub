const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },      // user id as string
    bookingId: { type: String, required: true },   // booking id as string
    amount: { type: Number, required: true },      // total amount paid
    paymentMethod: { 
      type: String, 
      enum: ['card', 'paypal', 'bank_transfer', 'cash'], 
      required: true 
    },
    paymentStatus: { 
      type: String, 
      enum: ['pending', 'completed','refunded'], 
      default: 'pending' 
    },
    transactionId: { type: String },               // optional: transaction reference
    paymentDate: { type: Date, default: Date.now },
    
    // Additional info depending on payment method
    paymentDetails: {
      type: Object, 
      default: {}
      /*
        Example structure:
        card: { last4: "1234", holderName: "John Doe", expiry: "12/25" }
        paypal: { email: "john@example.com" }
        bank_transfer: { accountNumber: "123456789", bankName: "ABC Bank" }
        cash: { notes: "Paid in person" }
      */
    },

  },
  {
    timestamps: true,  // automatically adds createdAt and updatedAt
  }
);

const PaymentModel = mongoose.model("Payment", paymentSchema);

module.exports = PaymentModel;
