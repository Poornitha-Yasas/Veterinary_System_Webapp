import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Inventory Management"
      subtitle="Sign in to manage central stock and supply requests"
      redirectTo="/viewMed"
    />
  );
}
