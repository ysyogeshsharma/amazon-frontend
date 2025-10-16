
"use client";
import React from "react";

interface sectioncategoryprops{
  showProductTypeActive:()=> void;
}

const ProductType = ({ showProductTypeActive }: sectioncategoryprops) => {
void showProductTypeActive;

  return (
    <div>
        Product Type page here
     <button onClick={showProductTypeActive}>
        vfjsgvfhsdh
     </button>
    </div>
  );
};


export default ProductType;
