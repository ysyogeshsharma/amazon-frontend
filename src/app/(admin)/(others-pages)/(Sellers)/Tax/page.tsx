
"use client";
import { useState } from "react";
import Showheaderfootersetting from "../../../../../components/setting/Showheaderfootersetting";
import Tax from "../../../../../components/Sellers/Tax";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showTax = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Showheaderfootersetting showHeaderFooterListAction={showTax} />
      ) : (
        <>
        <Tax showTaxlist={showTax} />
        </>
      )}
    </div>
  );
}
