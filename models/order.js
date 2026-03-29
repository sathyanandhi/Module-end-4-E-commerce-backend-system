const mongoose=require("mongoose");
const orderschema=mongoose.Schema({
        // user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'user' },
    // orderItems: [
    //     {
    //         name: { type: String, required: true },
    //         qty: { type: Number, required: true },
    //         price: { type: Number, required: true },
    //         product: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'product' },
    //     }
    // ],
     productName: {
    type: String,
    required: true,
  },
    shippingAddress: {  type: String,
    required: true,
    // address: { type: String, required: true },
    // city: { type: String, required: true },
    // postalCode: { type: String, required: true },
    // country: { type: String, required: true },
  },
  paymentMethod: {
    type: String,
    required: true,
  },
  paymentResult: {
    id: { type: String },
    status: { type: String },
    update_time: { type: String },
    email_address: { type: String },
    // You might store more details here from the payment gateway (e.g., Stripe, PayPal)
  },
  
  shippingPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  totalPrice: {
    type: Number,
    required: true,
    default: 0.0,
  },
  orderStatus: {
    type: String,
    required: true,
    default: 'pending', // e.g., pending, processing, shipped, delivered, cancelled
  },
  isPaid: {
    type: Boolean,
    required: true,
    default: false,
  },
  paidAt: {
    type: Date,
  },
  isDelivered: {
    type: Boolean,
    required: true,
    default: false,
  },
  deliveredAt: {
    type: Date,
  },
},
 {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

module.exports= mongoose.model('order', orderschema);

