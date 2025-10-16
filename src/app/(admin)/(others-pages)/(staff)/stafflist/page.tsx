
"use client";
import { useState } from "react";
import Showheaderfootersetting from "../../../../../components/setting/Showheaderfootersetting";
import Stafflist from "../../../../../components/staff/StaffList";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showStaffListRoll = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Showheaderfootersetting showHeaderFooterListAction={showStaffListRoll} />
      ) : (
        <>
        <Stafflist showStafflistAction={showStaffListRoll} />
        </>
      )}
    </div>
  );
}
