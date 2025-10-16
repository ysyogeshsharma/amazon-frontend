
"use client";
import { useState } from "react";
import Showheaderfootersetting from "../../../../../components/setting/Showheaderfootersetting";
import AddStaff from "../../../../../components/staff/AddStaff";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showAddStaffRoll = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Showheaderfootersetting showHeaderFooterListAction={showAddStaffRoll} />
      ) : (
        <>
        <AddStaff showAddStaffAction={showAddStaffRoll} />
        </>
      )}
    </div>
  );
}
