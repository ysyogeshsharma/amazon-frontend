
"use client";
import { useState } from "react";
import Sellerlist from "@/components/Sellers/Sellerlist";
import UpdateSellerlist from "@/components/Sellers/UpdateSellerlist";

export default function SignUp() {
  const [showList, setShowList] = useState<boolean>(false);
  const [sellerId, setShowSellerId] = useState<string>("");

  const showSellerlist = (id: string) => {
    setShowSellerId(id)
    // setShowList((prev) => {
    //   console.log("Toggling showList from", prev, "to", !prev);
    //   return !prev;
    // });
    setShowList(true)
  };

  return (
    <div>
      {showList ? (
        <UpdateSellerlist showUpdatesellerlist={()=> setShowList(false)} sellerId={sellerId} />
      ) : (
        <>
        <Sellerlist showSellerlist={showSellerlist} />
        </>
      )}
    </div>
  );
}
