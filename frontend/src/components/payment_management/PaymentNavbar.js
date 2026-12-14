import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import AddCardRoundedIcon from "@mui/icons-material/AddCardRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import TodayRoundedIcon from "@mui/icons-material/TodayRounded";

export default function PaymentNavbar() {
  return (
    <DepartmentSidebar
      title="Payment Manager"
      moduleKey="payments"
      items={[
        { to: "/add-payment", label: "Add Payment", icon: AddCardRoundedIcon },
        { to: "/display-payment", label: "All Payments", icon: ReceiptLongRoundedIcon },
        { to: "/daily-payment", label: "Daily Payments", icon: TodayRoundedIcon },
      ]}
    />
  );
}
