import React from "react";
import DepartmentSidebar from "../common/DepartmentSidebar";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import QuestionAnswerRoundedIcon from "@mui/icons-material/QuestionAnswerRounded";

export default function PetNavBar() {
  return (
    <DepartmentSidebar
      title="Pet Manager"
      moduleKey="pets"
      items={[
        { to: "/viewPets", label: "Pet Profiles", icon: PetsRoundedIcon },
        { to: "/Newform", label: "Add New Pet", icon: AddCircleOutlineRoundedIcon },
        { to: "/ViewInquiries", label: "Owner Inquiries", icon: QuestionAnswerRoundedIcon },
      ]}
    />
  );
}
