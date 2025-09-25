"use client";

import accountApiRequest from "@/apiRequests/account";
import { clientSessionToken } from "@/lib/http";

import { useEffect } from "react";

function Profile() {
  console.log(clientSessionToken.value);
  useEffect(() => {
    const fetchRequest = async () => {
      const result = await accountApiRequest.me(clientSessionToken.value);
      console.log(result);
    };
    fetchRequest();
  }, []);
  return <div>profile</div>;
}

export default Profile;
