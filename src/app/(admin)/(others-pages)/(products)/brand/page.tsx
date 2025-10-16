
"use client";
import { useState } from "react";
import Subcategory from "../../../../../components/products/Subcategory";
import Brand from "@/components/products/Brand";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showBrandActive = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        
        <Subcategory showsubcategoryActive={showBrandActive} />
      ) : (
        <>
        <Brand showBrandActive={showBrandActive} />
        </>
      )}
    </div>
  );
}
