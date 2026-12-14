import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Appointment Management"
      subtitle="Sign in to manage bookings and daily check-ins"
      redirectTo="/all"
    />
  );
}
