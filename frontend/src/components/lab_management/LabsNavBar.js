import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import ScienceRoundedIcon from "@mui/icons-material/ScienceRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import EventNoteRoundedIcon from "@mui/icons-material/EventNoteRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export default function LabsNavBar() {
  return (
    <DepartmentSidebar
      title="Laboratory Manager"
      moduleKey="labs"
      items={[
        { to: "/labs", label: "Laboratories", icon: ScienceRoundedIcon },
        { to: "/Createlab", label: "Add Laboratory", icon: AddCircleOutlineRoundedIcon },
        { to: "/Reservation", label: "Reservations", icon: EventNoteRoundedIcon },
        { to: "/CreateReservation", label: "Make Reservation", icon: EventAvailableRoundedIcon },
      ]}
      reportItems={[
        { to: "/LabReport", label: "Lab Reports", icon: AssessmentRoundedIcon },
      ]}
    />
  );
}
