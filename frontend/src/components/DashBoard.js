import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { STATS_CHANGED_EVENT } from "../api/client";
import "./styles/DashBoard.css";
import { BlueCrossLogo } from "./common/BrandSvg";
import { clearAuthSession, getAuthSession } from "../utils/auth";
import ThemeToggle from "./common/ThemeToggle";
import { toast } from "./common/UiFeedback";

import BadgeIcon from "@mui/icons-material/Badge";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ScienceIcon from "@mui/icons-material/Science";
import LocalPharmacyIcon from "@mui/icons-material/LocalPharmacy";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PetsIcon from "@mui/icons-material/Pets";
import DescriptionIcon from "@mui/icons-material/Description";
import PaymentsIcon from "@mui/icons-material/Payments";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

const MODULES = [
  {
    id: "staffBtn",
    to: "/DoctorView",
    title: "Staff Management",
    description: "Manage doctors, nurses, schedules, and credentials.",
    icon: BadgeIcon,
    tag: "HR & Roles",
  },
  {
    id: "appointmentBtn",
    to: "/all",
    title: "Appointment Management",
    description: "Schedule visits, daily check-ins, and vaccinations.",
    icon: EventAvailableIcon,
    tag: "Scheduling",
  },
  {
    id: "labBtn",
    to: "/Reservation",
    title: "Lab Management",
    description: "Manage diagnostic laboratories and test reservations.",
    icon: ScienceIcon,
    tag: "Diagnostics",
  },
  {
    id: "pharmacyBtn",
    to: "/medicineDetails",
    title: "Pharmacy Management",
    description: "Track pharmacy stock, prescriptions, and medicine orders.",
    icon: LocalPharmacyIcon,
    tag: "Dispensary",
  },
  {
    id: "inventoryBtn",
    to: "/viewMed",
    title: "Inventory Management",
    description: "Control central medicine inventory and supply requests.",
    icon: Inventory2Icon,
    tag: "Supply Chain",
  },
  {
    id: "petBtn",
    to: "/viewPets",
    title: "Pet Management",
    description: "Maintain pet profiles, vaccination history, and inquiries.",
    icon: PetsIcon,
    tag: "Pet Records",
  },
  {
    id: "prescriptionBtn",
    to: "/DocViewAppoinment",
    title: "Prescription Management",
    description: "Manage clinical prescriptions, medicines, and medical advice.",
    icon: DescriptionIcon,
    tag: "Clinical Rx",
  },
  {
    id: "paymentBtn",
    to: "/add-payment",
    title: "Payment Management",
    description: "Record consultations, billing receipts, and daily reports.",
    icon: PaymentsIcon,
    tag: "Billing",
  },
];

export default function DashBoard() {
  const navigate = useNavigate();
  const session = getAuthSession();
  const [stats, setStats] = useState({
    appointments: null,
    pets: null,
    staff: null,
    payments: null,
  });

  function handleLogout() {
    clearAuthSession();
    toast.info("Signed out of admin session");
    navigate("/login", { replace: true });
  }

  useEffect(() => {
    let active = true;
    const loadStats = () => {
      api
        .get("/stats")
        .then((res) => {
          if (!active) return;
          const d = res.data || {};
          setStats({
            appointments: d.appointments ?? "—",
            pets: d.pets ?? "—",
            staff: d.staff ?? "—",
            payments: d.payments ?? "—",
          });
        })
        .catch(() => {});
    };

    loadStats();
    window.addEventListener(STATS_CHANGED_EVENT, loadStats);
    return () => {
      active = false;
      window.removeEventListener(STATS_CHANGED_EVENT, loadStats);
    };
  }, []);

  return (
    <div className="vet-dashboard-page">
      <div className="vet-dashboard-shell">
        <header className="vet-dashboard-header">
          <div className="vet-brand">
            <div className="vet-brand-logo-wrap">
              <BlueCrossLogo className="vet-brand-logo" />
            </div>
            <div>
              <div className="vet-brand-kicker">
                <LocalHospitalRoundedIcon sx={{ fontSize: 15 }} />
                <span>Veterinary Hospital Management System</span>
              </div>
              <h1 className="vet-brand-title">Control Dashboard</h1>
            </div>
          </div>

          <div className="vet-header-actions">
            <ThemeToggle />
            <div className="vet-doctor-badge">
              <span className="vet-status-dot" />
              <div>
                <div className="vet-doctor-name">Dr. Chandani Kirihena</div>
                <div className="vet-doctor-role">
                  Signed in as {session?.username || "admin"}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="vet-logout-btn"
              onClick={handleLogout}
            >
              <LogoutRoundedIcon sx={{ fontSize: 18 }} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        <section className="vet-stats-strip" aria-label="Clinic Overview">
          <div className="vet-stat-pill">
            <span className="vet-stat-label">Scheduled Appointments</span>
            <strong className="vet-stat-value">
              {stats.appointments ?? "—"}
            </strong>
          </div>
          <div className="vet-stat-pill">
            <span className="vet-stat-label">Registered Pets</span>
            <strong className="vet-stat-value">{stats.pets ?? "—"}</strong>
          </div>
          <div className="vet-stat-pill">
            <span className="vet-stat-label">Clinical Staff</span>
            <strong className="vet-stat-value">{stats.staff ?? "—"}</strong>
          </div>
          <div className="vet-stat-pill">
            <span className="vet-stat-label">Payments Recorded</span>
            <strong className="vet-stat-value">{stats.payments ?? "—"}</strong>
          </div>
        </section>

        <main className="vet-modules-section">
          <div className="vet-section-heading">
            <h2>Hospital Departments</h2>
            <p>
              Full admin access enabled — open any department directly without
              signing in again.
            </p>
          </div>

          <div className="vet-modules-grid">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link key={mod.id} to={mod.to} className="vet-module-link">
                  <div className="vet-module-card" id={mod.id}>
                    <div className="vet-module-card-top">
                      <div className="vet-module-icon">
                        <Icon sx={{ fontSize: 28 }} />
                      </div>
                      <span className="vet-module-tag">{mod.tag}</span>
                    </div>
                    <h3 className="vet-module-title">{mod.title}</h3>
                    <p className="vet-module-desc">{mod.description}</p>
                    <div className="vet-module-cta">
                      <span>Open Module</span>
                      <ArrowForwardRoundedIcon sx={{ fontSize: 17 }} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </main>

        <footer className="vet-dashboard-footer">
          <span>BlueCross Veterinary Hospital Management System &copy; 2022–2026</span>
          <span>SLIIT &middot; Malabe, Sri Lanka &middot; +94 76 688 9001</span>
        </footer>
      </div>
    </div>
  );
}
