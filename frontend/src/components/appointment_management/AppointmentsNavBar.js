import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import TodayRoundedIcon from "@mui/icons-material/TodayRounded";
import AssignmentTurnedInRoundedIcon from "@mui/icons-material/AssignmentTurnedInRounded";
import VaccinesRoundedIcon from "@mui/icons-material/VaccinesRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export default function AppointmentsNavBar() {
  return (
    <DepartmentSidebar
      title="Appointments Manager"
      moduleKey="appointments"
      items={[
        { to: "/add", label: "Make Appointment", icon: AddCircleOutlineRoundedIcon },
        { to: "/all", label: "All Appointments", icon: CalendarMonthRoundedIcon },
        { to: "/dailyAppointments", label: "Daily Appointments", icon: TodayRoundedIcon },
        { to: "/checkedInAppointments", label: "Checked-In Queue", icon: AssignmentTurnedInRoundedIcon },
      ]}
      reportItems={[
        { to: "/Vaccinations", label: "Vaccinations", icon: VaccinesRoundedIcon },
        { to: "/AppointmentReport", label: "Appointment Report", icon: AssessmentRoundedIcon },
      ]}
    />
  );
}
