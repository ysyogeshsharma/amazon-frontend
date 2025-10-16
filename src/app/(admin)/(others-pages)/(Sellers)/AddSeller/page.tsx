
"use client";
import { useState } from "react";
import Showheaderfootersetting from "../../../../../components/setting/Showheaderfootersetting";
import AddSeller from "@/components/Sellers/AddSeller";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showAddSeller = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Showheaderfootersetting showHeaderFooterListAction={showAddSeller} />
      ) : (
        <>
        <AddSeller showAddSeller={showAddSeller} />
        </>
      )}
    </div>
  );
}
