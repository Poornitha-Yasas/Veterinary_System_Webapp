import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api, { STATS_CHANGED_EVENT } from "../../api/client";
import { BlueCrossLogo } from "./BrandSvg";
import { clearAuthSession, getAuthSession } from "../../utils/auth";
import ThemeToggle from "./ThemeToggle";
import { toast } from "./UiFeedback";
import "../styles/workspace.css";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import LocalPharmacyRoundedIcon from "@mui/icons-material/LocalPharmacyRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";

const PARTICLES = [
  { x: "8%", dur: "14s", delay: "0s" },
  { x: "18%", dur: "18s", delay: "2s" },
  { x: "31%", dur: "15s", delay: "4s" },
  { x: "46%", dur: "19s", delay: "1s" },
  { x: "62%", dur: "16s", delay: "3s" },
  { x: "75%", dur: "21s", delay: "5s" },
  { x: "86%", dur: "13s", delay: "2.5s" },
  { x: "94%", dur: "17s", delay: "6s" },
];

const MODULE_CONFIG = [
  {
    key: "appointments",
    name: "Appointment Management",
    subtitle: "Live scheduling, check-ins, vaccinations & clinic reports",
    icon: EventAvailableRoundedIcon,
    match: ["/add", "/all", "/dailyAppointments", "/updateAppointment", "/appointmentDetails", "/checkedInAppointments", "/Vaccinations", "/AppointmentReport"],
    actions: [
      { to: "/add", title: "Make Appointment", desc: "Book a new pet visit & time slot" },
      { to: "/all", title: "All Appointments", desc: "Browse, search & edit bookings" },
      { to: "/dailyAppointments", title: "Daily Queue", desc: "Check in arriving patients" },
      { to: "/checkedInAppointments", title: "Checked-In", desc: "Review checked-in visits" },
      { to: "/Vaccinations", title: "Vaccinations", desc: "Filter vaccination visits" },
      { to: "/AppointmentReport", title: "Print Report", desc: "Generate appointment summary" },
    ],
  },
  {
    key: "staff",
    name: "Staff Management",
    subtitle: "Veterinary doctors, nursing staff & salary records",
    icon: BadgeRoundedIcon,
    match: ["/DoctorView", "/AddDocter", "/addDoctor", "/Updatedoc", "/NurseView", "/AddNurse", "/UpdateNurse"],
    actions: [
      { to: "/DoctorView", title: "Doctors Roster", desc: "View & manage veterinary doctors" },
      { to: "/AddDocter", title: "Add Doctor", desc: "Register a new doctor profile" },
      { to: "/NurseView", title: "Nurses Roster", desc: "View & manage nursing staff" },
      { to: "/AddNurse", title: "Add Nurse", desc: "Register a new nurse profile" },
    ],
  },
  {
    key: "labs",
    name: "Laboratory Management",
    subtitle: "Diagnostic facilities, test schedules & lab reports",
    icon: ScienceRoundedIcon,
    match: ["/labs", "/Createlab", "/EditLab", "/Reservation", "/CreateReservation", "/EditReservation", "/LabReport"],
    actions: [
      { to: "/Reservation", title: "Reservations", desc: "Manage scheduled lab tests" },
      { to: "/CreateReservation", title: "New Reservation", desc: "Book a diagnostic lab test" },
      { to: "/labs", title: "Laboratories", desc: "View labs & assistants" },
      { to: "/Createlab", title: "Add Laboratory", desc: "Register a new diagnostic lab" },
      { to: "/LabReport", title: "Lab Report", desc: "Export & print lab reservations" },
    ],
  },
  {
    key: "pharmacy",
    name: "Pharmacy Management",
    subtitle: "Dispensary stock, prescription review & supply orders",
    icon: LocalPharmacyRoundedIcon,
    match: ["/medicineDetails", "/addMedicine", "/buyer/addRequest", "/prescription", "/View_Request", "/Update_Request", "/Update_Medicine", "/MedicineCode", "/PharmacyReport"],
    actions: [
      { to: "/medicineDetails", title: "Pharmacy Stock", desc: "Monitor dispensed medicines" },
      { to: "/addMedicine", title: "Add Medicine", desc: "Register new pharmacy stock" },
      { to: "/buyer/addRequest", title: "Request Stock", desc: "Submit inventory restock order" },
      { to: "/View_Request", title: "View Requests", desc: "Track pending stock orders" },
      { to: "/prescription", title: "Prescriptions", desc: "Review doctor prescriptions" },
      { to: "/PharmacyReport", title: "Pharmacy Report", desc: "Print pharmacy stock report" },
    ],
  },
  {
    key: "inventory",
    name: "Inventory Management",
    subtitle: "Central warehouse stock, expiry tracking & buyer approvals",
    icon: Inventory2RoundedIcon,
    match: ["/viewMed", "/AddMed", "/MedEdit", "/MedReport", "/BuyerReq"],
    actions: [
      { to: "/viewMed", title: "Inventory Stock", desc: "View all warehouse medicines" },
      { to: "/AddMed", title: "Add Stock", desc: "Record incoming medicine batch" },
      { to: "/BuyerReq", title: "Buyer Requests", desc: "Approve or reject pharmacy orders" },
      { to: "/MedReport", title: "Annual Report", desc: "Generate printable stock report" },
    ],
  },
  {
    key: "pets",
    name: "Pet Management",
    subtitle: "Pet patient records, vaccination dates & owner inquiries",
    icon: PetsRoundedIcon,
    match: ["/viewPets", "/ViewProfile", "/UpdateProfile", "/Newform", "/InquiryForm", "/ViewInquiries"],
    actions: [
      { to: "/viewPets", title: "Pet Profiles", desc: "Browse all registered pets" },
      { to: "/Newform/", title: "Register Pet", desc: "Create a new pet & owner profile" },
      { to: "/ViewInquiries", title: "Owner Inquiries", desc: "Review pet owner questions" },
    ],
  },
  {
    key: "prescriptions",
    name: "Prescription Management",
    subtitle: "Clinical prescriptions, medicine dosage & follow-up advice",
    icon: DescriptionRoundedIcon,
    match: ["/DocViewAppoinment", "/AllPrescription", "/Newprescription", "/DocViewPrescription", "/GivePrescrption", "/PrescriptionReport0"],
    actions: [
      { to: "/DocViewAppoinment", title: "Patient Queue", desc: "View appointments & open Rx" },
      { to: "/PrescriptionReport0", title: "Rx Report", desc: "Printable prescription summary" },
      { to: "/viewPets", title: "Pet Profiles", desc: "Cross-check pet history" },
    ],
  },
  {
    key: "payments",
    name: "Payment Management",
    subtitle: "Consultation billing, payment history & daily revenue",
    icon: PaymentsRoundedIcon,
    match: ["/add-payment", "/display-payment", "/update-payment", "/daily-payment"],
    actions: [
      { to: "/add-payment", title: "New Payment", desc: "Record consultation payment" },
      { to: "/display-payment", title: "All Payments", desc: "Search, edit & print receipts" },
      { to: "/daily-payment", title: "Daily Payments", desc: "Filter payments by date" },
    ],
  },
];

function resolveModule(pathname) {
  const clean = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return (
    MODULE_CONFIG.find((m) =>
      m.match.some((prefix) => {
        const p = prefix.toLowerCase().replace(/\/+$/, "");
        return clean === p || clean.startsWith(`${p}/`);
      })
    ) || MODULE_CONFIG[0]
  );
}

export default function WorkspaceShell({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const session = getAuthSession();
  const isDashboard = location.pathname === "/";
  const activeMod = resolveModule(location.pathname);
  const ModIcon = activeMod.icon;

  const [metrics, setMetrics] = useState({
    appointments: "—",
    checkedIn: "—",
    pets: "—",
    staff: "—",
    labs: "—",
    payments: "—",
  });

  useEffect(() => {
    if (isDashboard) return;
    let mounted = true;
    const loadMetrics = () => {
      api
        .get("/stats")
        .then((res) => {
          if (!mounted) return;
          const d = res.data || {};
          setMetrics({
            appointments: d.appointments ?? "—",
            checkedIn: d.checkedIn ?? "—",
            pets: d.pets ?? "—",
            staff: d.staff ?? "—",
            labs: d.reservations ?? "—",
            payments: d.payments ?? "—",
          });
        })
        .catch(() => {});
    };

    loadMetrics();
    window.addEventListener(STATS_CHANGED_EVENT, loadMetrics);
    return () => {
      mounted = false;
      window.removeEventListener(STATS_CHANGED_EVENT, loadMetrics);
    };
  }, [isDashboard]);

  function handleLogout() {
    clearAuthSession();
    toast.info("Signed out of admin session");
    navigate("/login", { replace: true });
  }

  return (
    <>
      <div className="vet-ambient-bg" aria-hidden="true">
        <div className="vet-ambient-grid" />
        <div className="vet-orb vet-orb-1" />
        <div className="vet-orb vet-orb-2" />
        <div className="vet-orb vet-orb-3" />
        <div className="vet-particles">
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="vet-particle"
              style={{ "--x": p.x, "--dur": p.dur, "--delay": p.delay }}
            />
          ))}
        </div>
      </div>

      {isDashboard ? (
        <div className="vet-workspace-frame">{children}</div>
      ) : (
        <div className="vet-workspace-frame">
          <header className="vet-topbar">
            <div className="vet-topbar-left">
              <Link to="/" className="vet-topbar-brand">
                <BlueCrossLogo className="vet-topbar-logo" />
                <span>BlueCross Vet</span>
              </Link>
              <span className="vet-topbar-sep">/</span>
              <span className="vet-topbar-crumb">
                <ModIcon sx={{ fontSize: 16 }} />
                <span>{activeMod.name}</span>
              </span>
            </div>

            <div className="vet-topbar-right">
              <span className="vet-live-pill">
                <span className="vet-pulse-dot" />
                <span>Admin · {session?.username || "admin"}</span>
              </span>
              <ThemeToggle />
              <Link to="/" className="vet-topbar-btn">
                <DashboardRoundedIcon sx={{ fontSize: 16 }} />
                <span>Dashboard</span>
              </Link>
              <button
                type="button"
                className="vet-topbar-btn vet-topbar-logout"
                onClick={handleLogout}
              >
                <LogoutRoundedIcon sx={{ fontSize: 16 }} />
                <span>Sign Out</span>
              </button>
            </div>
          </header>

          <div className="vet-workspace-body">{children}</div>

          <section className="vet-module-hub" aria-label="Department Quick Hub">
            <div className="vet-module-hub-inner">
              <div className="vet-hub-row">
                <div className="vet-hub-title-group">
                  <div className="vet-hub-badge">
                    <ModIcon sx={{ fontSize: 18 }} />
                  </div>
                  <div>
                    <h4 className="vet-hub-title">{activeMod.name}</h4>
                    <p className="vet-hub-sub">{activeMod.subtitle}</p>
                  </div>
                  <svg
                    className="vet-ecg-svg"
                    viewBox="0 0 140 30"
                    aria-hidden="true"
                  >
                    <path
                      className="vet-ecg-line"
                      d="M0,16 L32,16 L40,16 L46,6 L53,26 L61,3 L69,22 L75,16 L140,16"
                    />
                  </svg>
                </div>

                <div className="vet-hub-pills">
                  {activeMod.actions.map((act) => {
                    const current =
                      location.pathname.toLowerCase() ===
                      act.to.toLowerCase().replace(/\/$/, "");
                    return (
                      <Link
                        key={act.to}
                        to={act.to}
                        className={`vet-hub-pill-link ${
                          current ? "is-current" : ""
                        }`}
                      >
                        <span>{act.title}</span>
                        <ArrowOutwardRoundedIcon sx={{ fontSize: 13 }} />
                      </Link>
                    );
                  })}
                </div>

                <div className="vet-hub-inline-stats">
                  <span className="vet-hub-stat-chip">
                    Appts <strong>{metrics.appointments}</strong>
                  </span>
                  <span className="vet-hub-stat-chip">
                    Pets <strong>{metrics.pets}</strong>
                  </span>
                  <span className="vet-hub-stat-chip">
                    Staff <strong>{metrics.staff}</strong>
                  </span>
                  <span className="vet-hub-stat-chip">
                    Pay <strong>{metrics.payments}</strong>
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
