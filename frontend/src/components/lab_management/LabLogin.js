import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Laboratory Management"
      subtitle="Sign in to manage laboratories and test reservations"
      redirectTo="/Reservation"
    />
  );
}
