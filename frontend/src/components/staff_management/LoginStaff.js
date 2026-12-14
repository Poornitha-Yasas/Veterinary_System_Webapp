import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Staff Management"
      subtitle="Sign in to manage veterinary doctors and nurses"
      redirectTo="/DoctorView"
    />
  );
}
