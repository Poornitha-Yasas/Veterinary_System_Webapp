import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import ShoppingCartCheckoutRoundedIcon from "@mui/icons-material/ShoppingCartCheckoutRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

export default function MedNav() {
  return (
    <DepartmentSidebar
      title="Inventory Manager"
      moduleKey="inventory"
      items={[
        { to: "/viewMed", label: "Inventory Stock", icon: Inventory2RoundedIcon },
        { to: "/AddMed", label: "Add Medicine", icon: AddCircleOutlineRoundedIcon },
        { to: "/BuyerReq", label: "Buyer Requests", icon: ShoppingCartCheckoutRoundedIcon },
      ]}
      reportItems={[
        { to: "/MedReport", label: "Inventory Report", icon: AssessmentRoundedIcon },
      ]}
    />
  );
}
