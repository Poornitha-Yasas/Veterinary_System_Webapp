import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/navBar.css";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import LocalPharmacyRoundedIcon from "@mui/icons-material/LocalPharmacyRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";

const DEPARTMENTS = [
  { key: "appointments", label: "Appts", to: "/all", icon: EventAvailableRoundedIcon },
  { key: "staff", label: "Staff", to: "/DoctorView", icon: BadgeRoundedIcon },
  { key: "labs", label: "Labs", to: "/Reservation", icon: ScienceRoundedIcon },
  { key: "pharmacy", label: "Pharmacy", to: "/medicineDetails", icon: LocalPharmacyRoundedIcon },
  { key: "inventory", label: "Inventory", to: "/viewMed", icon: Inventory2RoundedIcon },
  { key: "pets", label: "Pets", to: "/viewPets", icon: PetsRoundedIcon },
  { key: "prescriptions", label: "Rx", to: "/DocViewAppoinment", icon: DescriptionRoundedIcon },
  { key: "payments", label: "Payments", to: "/display-payment", icon: PaymentsRoundedIcon },
];

export default function DepartmentSidebar({
  title,
  moduleKey,
  items = [],
  reportItems = [],
}) {
  return (
    <aside className="nav_main_container" aria-label={title}>
      <div className="nav_header">
        <p className="nav_heading_text">{title}</p>
      </div>

      <div className="nav_scroll_group">
        <div className="nav_section_label">Overview</div>
        <div className="nav_body">
          <NavLink to="/" end className="link_styles">
            <div className="nav_link_wrapper">
              <DashboardRoundedIcon fontSize="small" />
              <p className="nav_link clearfix">Dashboard</p>
            </div>
          </NavLink>
        </div>

        <div className="nav_section_label">Department Menu</div>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div className="nav_body" key={item.to}>
              <NavLink to={item.to} end={item.end} className="link_styles">
                <div className="nav_link_wrapper">
                  <Icon fontSize="small" />
                  <p className="nav_link clearfix">{item.label}</p>
                </div>
              </NavLink>
            </div>
          );
        })}

        {reportItems.length > 0 && (
          <>
            <div className="nav_section_label">Reports</div>
            {reportItems.map((item) => {
              const Icon = item.icon;
              return (
                <div className="nav_body" key={item.to}>
                  <NavLink to={item.to} className="link_styles">
                    <div className="nav_link_wrapper">
                      <Icon fontSize="small" />
                      <p className="nav_link clearfix">{item.label}</p>
                    </div>
                  </NavLink>
                </div>
              );
            })}
          </>
        )}
      </div>

      <div className="nav_footer_panel">
        <div className="nav_section_label">Switch Department</div>
        <div className="nav_dept_grid">
          {DEPARTMENTS.map((dept) => {
            const DeptIcon = dept.icon;
            const isCurrent = dept.key === moduleKey;
            return (
              <Link
                key={dept.key}
                to={dept.to}
                className={`nav_dept_chip ${isCurrent ? "is-current" : ""}`}
              >
                <DeptIcon sx={{ fontSize: 14 }} />
                <span>{dept.label}</span>
              </Link>
            );
          })}
        </div>
        <div className="nav_status_card">
          <VerifiedUserRoundedIcon sx={{ fontSize: 15 }} />
          <span>Full Admin Access · 8 Modules</span>
        </div>
      </div>
    </aside>
  );
}
