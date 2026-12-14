import React, { lazy } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";

// Eagerly loaded core shell, auth, feedback & dashboard
import PortalLogin from "./components/common/PortalLogin";
import ProtectedRoute from "./components/common/ProtectedRoute";
import UiFeedbackHost from "./components/common/UiFeedback";
import Dashboard from "./components/DashBoard";

// Lazy-loaded department screens (route-based code splitting)
// Appointment management
const AppointmentDetails = lazy(() => import("./components/appointment_management/AppointmentDetails"));
const Appointments = lazy(() => import("./components/appointment_management/Appointments"));
const CreateAppointment = lazy(() => import("./components/appointment_management/CreateAppointment"));
const EditAppointment = lazy(() => import("./components/appointment_management/EditAppointment"));
const DailyAppointments = lazy(() => import("./components/appointment_management/DailyAppointments"));
const CheckedInAppointments = lazy(() => import("./components/appointment_management/DailyCheckedInAppointments"));
const Vaccination = lazy(() => import("./components/appointment_management/VaccinationAppointments"));
const AppointmentReport = lazy(() => import("./components/appointment_management/AppointmentReport"));

// Lab management
const Labs = lazy(() => import("./components/lab_management/Labs"));
const Createlab = lazy(() => import("./components/lab_management/Createlab"));
const EditLab = lazy(() => import("./components/lab_management/EditLab"));
const Reservation = lazy(() => import("./components/lab_management/Reservation"));
const CreateReservation = lazy(() => import("./components/lab_management/CreateReservation"));
const EditReservation = lazy(() => import("./components/lab_management/EditReservation"));
const LabReport = lazy(() => import("./components/lab_management/LabReport"));

// Pharmacy management
const AddMedicine = lazy(() => import("./components/pharamarcy_management/Add_Medicine"));
const MedicineDetails = lazy(() => import("./components/pharamarcy_management/Medicine_Details"));
const BuyerRequest = lazy(() => import("./components/pharamarcy_management/Buyer_Request"));
const ViewPrescription = lazy(() => import("./components/pharamarcy_management/View_Prescription"));
const UpdateMedicine = lazy(() => import("./components/pharamarcy_management/Update_Medicine"));
const MedicineCode = lazy(() => import("./components/pharamarcy_management/MedicineCode"));
const ViewRequest = lazy(() => import("./components/pharamarcy_management/View_Request"));
const UpdateRequest = lazy(() => import("./components/pharamarcy_management/Update_Request"));
const PharmacyReport = lazy(() => import("./components/pharamarcy_management/PharmacyReport"));

// Inventory management
const ViewMed = lazy(() => import("./components/inventory_management/ViewMed"));
const AddMed = lazy(() => import("./components/inventory_management/AddMed"));
const MedEdit = lazy(() => import("./components/inventory_management/MedEdit"));
const MedReport = lazy(() => import("./components/inventory_management/MedReport"));
const BuyerReq = lazy(() => import("./components/inventory_management/BuyerReq"));

// Prescription management
const AllPrescription = lazy(() => import("./components/prescription_management/AllPrescription"));
const Newprescription = lazy(() => import("./components/prescription_management/Newprescription"));
const DocViewPrescription = lazy(() => import("./components/prescription_management/DocViewPrescription"));
const DocViewAppoinment = lazy(() => import("./components/prescription_management/DocViewAppoinment"));
const GivePrescrption = lazy(() => import("./components/prescription_management/GivePrescrption"));
const PrescriptionReport0 = lazy(() => import("./components/prescription_management/PrescriptionReport0"));

// Pet management
const ViewPets = lazy(() => import("./components/pet_management/ViewPets"));
const ViewProfile = lazy(() => import("./components/pet_management/ViewProfile"));
const UpdateProfile = lazy(() => import("./components/pet_management/UpdateProfile"));
const Newform = lazy(() => import("./components/pet_management/Newform"));
const InquiryForm = lazy(() => import("./components/pet_management/InquiryForm"));
const ViewInquiries = lazy(() => import("./components/pet_management/ViewInquiries"));

// Staff management
const AddDocter = lazy(() => import("./components/staff_management/AddDocter"));
const AddNurse = lazy(() => import("./components/staff_management/AddNurse"));
const DoctorView = lazy(() => import("./components/staff_management/DoctorView"));
const Updatedoc = lazy(() => import("./components/staff_management/Updatedoc"));
const NurseView = lazy(() => import("./components/staff_management/NurseView"));
const UpdateNurse = lazy(() => import("./components/staff_management/UpdateNurse"));

// Payment management
const DoPayment = lazy(() => import("./components/payment_management/DoPayment"));
const DisplayPaymets = lazy(() => import("./components/payment_management/DisplayPaymets"));
const UpdatePayment = lazy(() => import("./components/payment_management/UpdatePayment"));
const DailyPayment = lazy(() => import("./components/payment_management/DailyPayment"));

// Light theme override layer (loaded last for clean cascade precedence)
import "./components/styles/light-theme.css";

const protect = (element) => <ProtectedRoute>{element}</ProtectedRoute>;

export default function App() {
  return (
    <BrowserRouter>
      <UiFeedbackHost />
      <Routes>
        {/* Unified single admin login */}
        <Route path="/login" element={<PortalLogin redirectTo="/" />} />
        {/* Legacy login URLs redirect automatically once signed in */}
        <Route path="/applogin" element={<PortalLogin redirectTo="/all" />} />
        <Route path="/invLogin" element={<PortalLogin redirectTo="/viewMed" />} />
        <Route path="/labLogin" element={<PortalLogin redirectTo="/Reservation" />} />
        <Route path="/petLogin" element={<PortalLogin redirectTo="/viewPets" />} />
        <Route path="/phrLogin" element={<PortalLogin redirectTo="/medicineDetails" />} />
        <Route path="/LoginStaff" element={<PortalLogin redirectTo="/DoctorView" />} />
        <Route path="/loginPrescription" element={<PortalLogin redirectTo="/DocViewAppoinment" />} />

        {/* Dashboard */}
        <Route path="/" element={protect(<Dashboard />)} />

        {/* Appointment management */}
        <Route path="/add" element={protect(<CreateAppointment />)} />
        <Route path="/all" element={protect(<Appointments />)} />
        <Route path="/dailyAppointments" element={protect(<DailyAppointments />)} />
        <Route path="/updateAppointment/:id" element={protect(<EditAppointment />)} />
        <Route path="/appointmentDetails/:id" element={protect(<AppointmentDetails />)} />
        <Route path="/checkedInAppointments" element={protect(<CheckedInAppointments />)} />
        <Route path="/Vaccinations" element={protect(<Vaccination />)} />
        <Route path="/AppointmentReport" element={protect(<AppointmentReport />)} />

        {/* Lab management */}
        <Route path="/labs" element={protect(<Labs />)} />
        <Route path="/Createlab" element={protect(<Createlab />)} />
        <Route path="/LabReport" element={protect(<LabReport />)} />
        <Route path="/EditLab/:id" element={protect(<EditLab />)} />
        <Route path="/Reservation" element={protect(<Reservation />)} />
        <Route path="/CreateReservation" element={protect(<CreateReservation />)} />
        <Route path="/EditReservation/:id" element={protect(<EditReservation />)} />

        {/* Pharmacy management */}
        <Route path="/medicineDetails" element={protect(<MedicineDetails />)} />
        <Route path="/addMedicine" element={protect(<AddMedicine />)} />
        <Route path="/buyer/addRequest" element={protect(<BuyerRequest />)} />
        <Route path="/prescription" element={protect(<ViewPrescription />)} />
        <Route path="/View_Request" element={protect(<ViewRequest />)} />
        <Route path="/Update_Request/:id" element={protect(<UpdateRequest />)} />
        <Route path="/Update_Medicine/:id" element={protect(<UpdateMedicine />)} />
        <Route path="/MedicineCode" element={protect(<MedicineCode />)} />
        <Route path="/PharmacyReport" element={protect(<PharmacyReport />)} />

        {/* Inventory management */}
        <Route path="/viewMed" element={protect(<ViewMed />)} />
        <Route path="/AddMed" element={protect(<AddMed />)} />
        <Route path="/MedEdit/:id" element={protect(<MedEdit />)} />
        <Route path="/MedReport" element={protect(<MedReport />)} />
        <Route path="/BuyerReq" element={protect(<BuyerReq />)} />

        {/* Prescription management */}
        <Route path="/DocViewAppoinment" element={protect(<DocViewAppoinment />)} />
        <Route path="/AllPrescription/:petid" element={protect(<AllPrescription />)} />
        <Route path="/Newprescription/:id" element={protect(<Newprescription />)} />
        <Route path="/DocViewPrescription/:petid/:id" element={protect(<DocViewPrescription />)} />
        <Route path="/GivePrescrption/:petid/:id" element={protect(<GivePrescrption />)} />
        <Route path="/PrescriptionReport0" element={protect(<PrescriptionReport0 />)} />

        {/* Pet management */}
        <Route path="/viewPets" element={protect(<ViewPets />)} />
        <Route path="/ViewProfile/:id" element={protect(<ViewProfile />)} />
        <Route path="/UpdateProfile/:id" element={protect(<UpdateProfile />)} />
        <Route path="/Newform/" element={protect(<Newform />)} />
        <Route path="/InquiryForm/:id" element={protect(<InquiryForm />)} />
        <Route path="/ViewInquiries" element={protect(<ViewInquiries />)} />

        {/* Staff management */}
        <Route path="/addDoctor" element={protect(<AddDocter />)} />
        <Route path="/AddNurse" element={protect(<AddNurse />)} />
        <Route path="/DoctorView" element={protect(<DoctorView />)} />
        <Route path="/AddDocter" element={protect(<AddDocter />)} />
        <Route path="/Updatedoc/:id" element={protect(<Updatedoc />)} />
        <Route path="/NurseView" element={protect(<NurseView />)} />
        <Route path="/UpdateNurse/:id" element={protect(<UpdateNurse />)} />

        {/* Payment management */}
        <Route path="/add-payment" element={protect(<DoPayment />)} />
        <Route path="/display-payment" element={protect(<DisplayPaymets />)} />
        <Route path="/update-payment" element={protect(<UpdatePayment />)} />
        <Route path="/daily-payment" element={protect(<DailyPayment />)} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
