import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Pharmacy Management"
      subtitle="Sign in to manage pharmacy medicines and requests"
      redirectTo="/medicineDetails"
    />
  );
}
