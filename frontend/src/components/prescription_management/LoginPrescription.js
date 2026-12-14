import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Admin Login"
      subtitle="Sign in once to access all departments including prescriptions"
      redirectTo="/DocViewAppoinment"
    />
  );
}
