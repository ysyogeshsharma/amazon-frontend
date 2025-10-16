
"use client";
import { useState } from "react";
import Role from "../../../../../components/staff/Role";
import RoleList from "../../../../../components/staff/RoleList";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showstaffRoll = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <RoleList showRoleListAction={showstaffRoll} />
      ) : (
        <>
        <Role showRoleAction={showstaffRoll} />
        </>
      )}
    </div>
  );
}
