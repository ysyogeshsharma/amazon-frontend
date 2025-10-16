
"use client";
import { useState } from "react";
import HeaderFooterSetting from "../../../../../components/setting/headerfootersetting";
import Showheaderfootersetting from "../../../../../components/setting/Showheaderfootersetting";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showHeaderFooter = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Showheaderfootersetting showHeaderFooterListAction={showHeaderFooter} />
      ) : (
        <>
        <HeaderFooterSetting showHeaderFooterAction={showHeaderFooter} />
        </>
      )}
    </div>
  );
}
