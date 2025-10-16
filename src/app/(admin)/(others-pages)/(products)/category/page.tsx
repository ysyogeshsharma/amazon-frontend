
"use client";
import { useState } from "react";
import Category from "../../../../../components/products/Category";
import Subcategory from "../../../../../components/products/Subcategory";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showCategoryActive = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        
        <Subcategory showsubcategoryActive={showCategoryActive} />
      ) : (
        <>
        <Category showCategoryActive={showCategoryActive} />
        </>
      )}
    </div>
  );
}
