const mongoose = require("mongoose");

// Creating schema
const Schema = mongoose.Schema;
const paymentSchema = new Schema({
  owner_name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  contact_number: {
    type: String,
    required: true,
  },
  pet_name: {
    type: String,
    required: true,
  },
  appointment_number: {
    type: String,
    required: true,
  },
  appointment_date: {
    type: Date,
    required: true,
  },
});

// Auto Generate createdAt & updatedAt fields
paymentSchema.set("timestamps", true);

// Exporting schema to the DB
const PaymentModel = mongoose.model("paymentModel", paymentSchema);
module.exports = PaymentModel;
