const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const seedDatabase = require("./seed");
const Doctor = require("./models/Doctor");
const Nurse = require("./models/Nurse");
const Profile = require("./models/profile");
const Inquiry = require("./models/inquiry");
const Appointment = require("./models/Appointment");
const CheckedInAppointment = require("./models/CheckedInAppointment");
const Lab = require("./models/lab");
const Reservation = require("./models/reservation");
const MedicineIn = require("./models/medicineIn");
const Medicine = require("./models/medicines");
const Request = require("./models/requests");
const Prescription = require("./models/prescription");
const PaymentModel = require("./models/paymentModel");

const app = express();
const PORT = process.env.PORT || 8000;

// app middleware
app.use(cors());
app.use(bodyParser.json());

// import routes
// appointment management routes
const appointmentRouter = require("./routes/appointment_management/appointments");
const checkedInAppointment = require("./routes/appointment_management/CheckedInAppointments.js");
// lab management routes
const labRoutes = require("./routes/lab_management/labs");
const reservationRouts = require("./routes/lab_management/reservation");
// pharmacy management routes
const medicineRoutes = require("./routes/pharmarcy_management/medicine");
const requestRoutes = require("./routes/pharmarcy_management/request");
// staff management routes
const doctorRoutes = require("./routes/staff_management/doctors");
const nurseRoutes = require("./routes/staff_management/nurses");
// inventory management router
const medicinesRouter = require("./routes/inventory_management/medicines");
// prescription management
const prescriptionRoutes = require("./routes/prescription_management/prescription");
// pet management routes
const profilesRoutes = require("./routes/pet_management/profiles");
const inquiriesRoutes = require("./routes/pet_management/inquiries");
// payment management routes
const paymentRoutes = require("./routes/payment_management/paymentController");
// admin route
const adminRoute = require("./routes/admin");

// health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    dbState: mongoose.connection.readyState,
  });
});

// lightweight clinic counts aggregation (replaces 7+ full-collection fetches)
app.get("/stats", async (req, res) => {
  try {
    const [
      appointments,
      checkedIn,
      pets,
      inquiries,
      doctors,
      nurses,
      labs,
      reservations,
      inventory,
      pharmacy,
      pendingRequests,
      prescriptions,
      payments,
    ] = await Promise.all([
      Appointment.countDocuments(),
      CheckedInAppointment.countDocuments(),
      Profile.countDocuments(),
      Inquiry.countDocuments(),
      Doctor.countDocuments(),
      Nurse.countDocuments(),
      Lab.countDocuments(),
      Reservation.countDocuments(),
      MedicineIn.countDocuments(),
      Medicine.countDocuments(),
      Request.countDocuments({ status: "null" }),
      Prescription.countDocuments(),
      PaymentModel.countDocuments(),
    ]);

    return res.json({
      appointments,
      checkedIn,
      pets,
      inquiries,
      doctors,
      nurses,
      staff: doctors + nurses,
      labs,
      reservations,
      inventory,
      pharmacy,
      pendingRequests,
      prescriptions,
      payments,
    });
  } catch (error) {
    return res.status(500).json({ error: "Failed to load clinic statistics" });
  }
});

// route middleware
// appointment management
app.use("/appointment", appointmentRouter);
app.use("/chekedInAppointment", checkedInAppointment);
// lab management route
app.use("/lab", labRoutes);
app.use("/reservation", reservationRouts);
// Pharmacy management
app.use("/pharamarcy", medicineRoutes);
app.use("/requests", requestRoutes);
// Staff management
app.use("/doctors", doctorRoutes);
app.use("/nurses", nurseRoutes);
// inventory management
app.use("/medicine", medicinesRouter);
// prescription management
app.use("/prescriptions", prescriptionRoutes);
// pet management
app.use("/profile", profilesRoutes);
app.use("/inquiry", inquiriesRoutes);
// payment management
app.use("/payment", paymentRoutes);
// admin
app.use("/admin", adminRoute);

let mongod = null;

async function startServer() {
  let mongoUrl = process.env.MONGODB_URL;

  if (!mongoUrl) {
    const { MongoMemoryServer } = require("mongodb-memory-server-core");
    const dbPath = path.join(__dirname, ".mongodb-data");
    fs.mkdirSync(dbPath, { recursive: true });

    console.log("MONGODB_URL not set — starting persistent local MongoDB...");
    mongod = await MongoMemoryServer.create({
      binary: {
        version: "5.0.28",
      },
      instance: {
        dbPath,
        storageEngine: "wiredTiger",
        dbName: "vet_hospital_db",
      },
    });
    mongoUrl = mongod.getUri("vet_hospital_db");
    console.log(`Embedded MongoDB running at ${mongoUrl}`);
  }

  await mongoose.connect(mongoUrl, {
    useCreateIndex: true,
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false,
  });

  console.log("mongodb Connection success!");

  await seedDatabase();

  const server = app.listen(PORT, () => {
    console.log(`Server is up and running on port number: ${PORT}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await mongoose.disconnect();
      if (mongod) {
        await mongod.stop();
      }
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
