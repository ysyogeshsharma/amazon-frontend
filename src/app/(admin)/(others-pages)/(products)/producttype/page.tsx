
"use client";
import { useState } from "react";
import Subcategory from "../../../../../components/products/Subcategory";
import ProductType from "../../../../../components/products/ProductType";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);

  const showProductTypeActive = () => {
    setShowList((prev) => {
      console.log("Toggling showList from", prev, "to", !prev);
      return !prev;
    });
  };

  return (
    <div>
      {showList ? (
        <Subcategory showsubcategoryActive={showProductTypeActive} />
      ) : (
        <>
        <ProductType showProductTypeActive={showProductTypeActive} />
        </>
      )}
    </div>
  );
}
