import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import GroupAddRoundedIcon from "@mui/icons-material/GroupAddRounded";
import BadgeRoundedIcon from "@mui/icons-material/BadgeRounded";

export default function StaffNav() {
  return (
    <DepartmentSidebar
      title="Staff Manager"
      moduleKey="staff"
      items={[
        { to: "/DoctorView", label: "Doctors Roster", icon: MedicalServicesRoundedIcon },
        { to: "/AddDocter", label: "Add Doctor", icon: PersonAddAlt1RoundedIcon },
        { to: "/NurseView", label: "Nurses Roster", icon: BadgeRoundedIcon },
        { to: "/AddNurse", label: "Add Nurse", icon: GroupAddRoundedIcon },
      ]}
    />
  );
}
