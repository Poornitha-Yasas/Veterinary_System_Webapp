import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export default function PrescriptionNavBar() {
  return (
    <DepartmentSidebar
      title="Prescription Manager"
      moduleKey="prescriptions"
      items={[
        { to: "/DocViewAppoinment", label: "Patient Appointments", icon: AssignmentRoundedIcon },
      ]}
      reportItems={[
        { to: "/PrescriptionReport0", label: "Prescription Report", icon: AssessmentRoundedIcon },
      ]}
    />
  );
}
