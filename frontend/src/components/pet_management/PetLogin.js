import React from "react";
import PortalLogin from "../common/PortalLogin";

export default function MemberLogin() {
  return (
    <PortalLogin
      department="Pet Management"
      subtitle="Sign in to manage pet profiles and owner inquiries"
      redirectTo="/viewPets"
    />
  );
}
