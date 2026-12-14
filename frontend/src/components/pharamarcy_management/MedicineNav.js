import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import MedicationRoundedIcon from "@mui/icons-material/MedicationRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import NoteAddRoundedIcon from "@mui/icons-material/NoteAddRounded";
import ListAltRoundedIcon from "@mui/icons-material/ListAltRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export default function MedicineNav() {
  return (
    <DepartmentSidebar
      title="Pharmacy Manager"
      moduleKey="pharmacy"
      items={[
        { to: "/medicineDetails", label: "Medicine Stock", icon: MedicationRoundedIcon },
        { to: "/addMedicine", label: "Add Medicine", icon: AddCircleOutlineRoundedIcon },
        { to: "/buyer/addRequest", label: "Request Stock", icon: NoteAddRoundedIcon },
        { to: "/View_Request", label: "View Requests", icon: ListAltRoundedIcon },
        { to: "/prescription", label: "Prescriptions", icon: DescriptionRoundedIcon },
      ]}
      reportItems={[
        { to: "/PharmacyReport", label: "Pharmacy Report", icon: AssessmentRoundedIcon },
      ]}
    />
  );
}
