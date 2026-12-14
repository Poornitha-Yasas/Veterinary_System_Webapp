const express = require("express");
const mongoose = require("mongoose");
const PaymentModel = require("../../models/paymentModel");

const router = express.Router();

// Creating new payment
router.post("/create", async (req, res) => {
  const payment = req.body;
  const newPayment = new PaymentModel(payment);

  try {
    await newPayment.save();
    res.status(200).json(newPayment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Getting all payments
router.get("/", async (req, res) => {
  try {
    const findPayment = await PaymentModel.find();
    res.status(200).json(findPayment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Getting payment details using payment ID
router.get("/get/:id", async (req, res) => {
  const { id: _id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    return res.status(400).send("Invalid Payment ID detected");
  }

  try {
    const findPayment = await PaymentModel.findById(_id);
    if (!findPayment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    res.status(200).json(findPayment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Updating payment
router.patch("/update/:id", async (req, res) => {
  const { id: _id } = req.params;
  const payment = req.body;

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    return res.status(400).send("Invalid Payment ID detected");
  }

  try {
    const updatedPayment = await PaymentModel.findByIdAndUpdate(_id, payment, {
      new: true,
    });
    res.json(updatedPayment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Deleting payment
router.delete("/delete/:id", async (req, res) => {
  const { id: _id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(_id)) {
    return res.status(400).send("Invalid Payment ID detected");
  }

  try {
    await PaymentModel.findByIdAndRemove(_id);
    res.json({ message: "payment deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
