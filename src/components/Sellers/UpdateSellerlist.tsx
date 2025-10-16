"use client";
import React, { useState, useEffect, useCallback } from "react";
import PageBreadcrumb from "../common/PageBreadcrumb";
import Cookies from "js-cookie";
import axiosInstance from "@/lib/config/axiosInstance";

interface ShowBannerProps {
  showUpdatesellerlist: () => void;
  sellerId: string;
}

interface UpdateSellerResponse {
  data: {
    updateSeller: {
     id: string;
      name: string;
      email: string;
      contact: string;
      businessName: string;
      gstNumber: string;
      gstimage?: string;
      panNumber: string;
      panname: string;
      panimage?: string;
      addressproff: string;
      addressimage?: string;
      companylogo?: string;
      branchname: string;
      bankaccount: string;
      ifsc: string;
      beneficiaryname: string;
      upiaddress: string;
      personaladdress: string;
      state: string;
      city: string;
      areacode: string;
      fassaino: string;
      commission: number;
      status: string;
      isVerified: string;
    };
  };
}

interface Seller {
  id: string;
  name: string;
  email: string;
  contact: string;
  businessName: string;
  gstNumber: string;
  gstimage: string;
  panNumber: string;
  panname: string;
  panimage: string;
  addressproff: string;
  addressimage: string;
  companylogo: string;
  branchname: string;
  bankaccount: string;
  ifsc: string;
  beneficiaryname: string;
  upiaddress: string;
  personaladdress: string;
  state: string;
  city: string;
  areacode: string;
  fassaino: string;
  commission: number;
  status: string;
  isVerified: boolean;
}

interface GetAllSellersResponse {
  data: {
    getAllSellers: {
      data: Seller[];
      pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
      };
    };
  };
}

const UpdateSellerlist = ({showUpdatesellerlist, sellerId }: ShowBannerProps) => {
  const [formData, setFormData]= useState({
    name:"",
    companyName: "",
    companyLogo:"" as string | File,
    email:"",
    contact:"",
    gst:"",
    fssatLicenseNumber:"",
    pan:"",
    panName:"",
    panImage:"" as string | File,
    address:"" as string | File,
    incorporationDate:"",
    commission:"",
    personalAddress:"",
    latitude:"",
    longitude:"",
    state:"",
    city:"",
    areaCode:"",
    street:"",
    branchName:"",
    bankAccount:"",
    ifsccode:"",
    beneficiary:"",
    upiaddress:"",
    openingtime:"",
    closingtime:"",
    deliveryCharge:"",
    packingCharge:"",
    holiday:"",
    closingDay:"",
    isVerified:"",
    isStatus:"",
    addressProof:"",
  })
  void showUpdatesellerlist;
  const [loading, setLoading]=useState(false)
    const [sellers, setSellers] = useState<Seller[]>([]);
 const token= Cookies.get("token");

 console.log("sellerId",sellerId)
 console.log("loading",loading)

 const selectedSeller=sellers.find(seller=>seller.id===sellerId)

 console.log("selectedSeller",selectedSeller)

  const fetchSellers = useCallback(async () => {
     setLoading(true);
     try {
       const response = await axiosInstance.post<GetAllSellersResponse>("/graphql", {
         query: `
           query GetAllSellers($pagination: PaginationInput, $search: String) {
             getAllSellers(pagination: $pagination, search: $search) {
               data {
                 id
                 name
                 email
                 contact
                 businessName
                 gstNumber
                 gstimage
                 panNumber
                 panname
                 panimage
                 addressproff
                 addressimage
                 companylogo
                 branchname
                 bankaccount
                 ifsc
                 beneficiaryname
                 upiaddress
                 personaladdress
                 state
                 city
                 areacode
                 fassaino
                 commission
                 status
                 isVerified
               }
               pagination {
                 total
                 page
                 limit
                 totalPages
               }
             }
           }
         `,
        
       });
 
       const result = response.data?.data?.getAllSellers;
       if (result) {
         setSellers(result.data);
       }
     } catch (err) {
       console.error("Error fetching sellers:", err);
     } finally {
       setLoading(false);
     }
   }, []);

    useEffect(() => {
       fetchSellers();
     }, [fetchSellers]);

     useEffect(() => {
  if (selectedSeller) {
    setFormData((prev) => ({
      ...prev,
            name: selectedSeller.name || "",
      email: selectedSeller.email || "",
      companyName: selectedSeller.businessName || "",
      companyLogo: selectedSeller.companylogo || "",
      contact: selectedSeller.contact || "",
      gst: selectedSeller.gstNumber || "",
      fssatLicenseNumber: selectedSeller.fassaino || "",
      pan: selectedSeller.panNumber || "",
      panName: selectedSeller.panname || "",
      panImage: selectedSeller.panimage || "",
      address: selectedSeller.addressimage || "",
      commission: selectedSeller.commission?.toString() || "",
      personalAddress: selectedSeller.personaladdress || "",
      state: selectedSeller.state || "",
      city: selectedSeller.city || "",
      areaCode: selectedSeller.areacode || "",
      branchName: selectedSeller.branchname || "",
      bankAccount: selectedSeller.bankaccount || "",
      ifsccode: selectedSeller.ifsc || "",
      beneficiary: selectedSeller.beneficiaryname || "",
      upiaddress: selectedSeller.upiaddress || "",
      isVerified: selectedSeller.isVerified?.toString() || "",
      isStatus: selectedSeller.status || "",
      addressProof: selectedSeller.addressproff || "",
      incorporationDate: "",
      latitude: "",
      longitude: "",
      street: "",
      openingtime: "",
      closingtime: "",
      deliveryCharge: "",
      packingCharge: "",
      holiday: "",
      closingDay: "",

    }));
  }
}, [selectedSeller]);

  const handelUpdate= async()=>{

    if(!sellerId ||!token) return;

    try{
      const updatedData= {
        query:`
        mutation Mutation($input: UpdateSellerInput!) {
          updateSeller(input: $input) {
            id
            name
            email
            contact
            businessName
            gstNumber
            gstimage
            panNumber
            panname
            panimage
            addressproff
            addressimage
            companylogo
            branchname
            bankaccount
            ifsc
            beneficiaryname
            upiaddress
            personaladdress
            state
            city
            areacode
            fassaino
            commission
            status
            isVerified
          }
        }`,
        variables:{
          input: {
                id:sellerId,
                name: formData.name,
                email: formData.email,
                contact: formData.contact,
                businessName: formData.companyName,
                gstNumber: formData.gst,
                panNumber: formData.pan,
                panname: formData.panName,
                addressproff: (formData.addressProof || null),
                personaladdress: formData.personalAddress,
                state: formData.state,
                city: formData.city,
                areacode: formData.areaCode,
                fassaino: formData.fssatLicenseNumber,
                commission:formData.commission,
                status: (formData.isStatus || null),
                isVerified: formData.isVerified,
                branchname: formData.branchName,
                bankaccount: formData.bankAccount,
                ifsc: formData.ifsccode,
                beneficiaryname: formData.beneficiary,
                upiaddress: formData.upiaddress,
                panimage: null,
                addressimage: null,
                companylogo: null,
              },
        },
      };

        const map = {
      "0": ["variables.input.panimage"],
      "1": ["variables.input.addressimage"],
      "2": ["variables.input.companylogo"],
    };

    const form = new FormData();
    form.append("operations", JSON.stringify(updatedData));

    form.append("map", JSON.stringify(map));
    form.append("0", formData.panImage);
    form.append("1", formData.address);
    form.append("2", formData.companyLogo);

    const res =await axiosInstance.post<UpdateSellerResponse>("/graphql", form, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    const result = res.data?.data?.updateSeller;

    console.log("form",result)
    if (result?.id) {
      alert("Seller updated successfully");
      showUpdatesellerlist(); 
    } else {
      alert("Update failed");
    }
  } catch (error) {
    console.error("Error updating seller:", error);
    alert("Something went wrong");
  }
};

  console.log("formdata", formData)

  return (
    <div>
      <PageBreadcrumb pageTitle="Update Seller"/>
        <div className="p-6 bg-white rounded border border-gray-300">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div>
      <label className="block font-medium mb-1">Name *</label>
      <input type="text" value={formData.name} onChange={(e)=>setFormData({...formData, name:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="Olele" />
    </div>

    <div>
      <label className="block font-medium mb-1">Company name *</label>
      <input type="text" value={formData.companyName} onChange={(e)=>setFormData({...formData, companyName:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="Olele" />
    </div>
    <div>
      <label className="block font-medium mb-1">Company Logo *</label>
      <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, companyLogo: file });
              }} className="w-full border px-3 py-2 rounded" placeholder="Olele" />
               {/* <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, companyLogo: file });
              }} className="w-full border px-3 py-2 rounded" placeholder="Olele" /> */}
    </div>

    <div>
      <label className="block font-medium mb-1">Email address *</label>
      <input type="email" value={formData.email} onChange={(e)=>setFormData({...formData, email:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="olele@example.com" />
    </div>

    <div>
      <label className="block font-medium mb-1">Contact No. *</label>
      <input type="text" value={formData.contact} onChange={(e)=>setFormData({...formData, contact:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="9988767676" />
    </div>

    <div>
      <label className="block font-medium mb-1">GST *</label>
      <input type="text" value={formData.gst} onChange={(e)=>setFormData({...formData, gst:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="27AAECJ1349N1Z8" />
    </div>

    <div>
      <label className="block font-medium mb-1">FSSAI License Number</label>
      <input type="text" value={formData.fssatLicenseNumber} onChange={(e)=>setFormData({...formData, fssatLicenseNumber:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    <div>
      <label className="block font-medium mb-1">PAN Number *</label>
      <input type="text" value={formData.pan} onChange={(e)=>setFormData({...formData, pan:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="AAFCP0623G" />
    </div>

    <div>
      <label className="block font-medium mb-1">Name as per PAN *</label>
      <input type="text" value={formData.panName} onChange={(e)=>setFormData({...formData, panName:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    <div>
      <label className="block font-medium mb-1">PAN Image</label>
      <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, panImage: file });
              }} className="w-full border px-3 py-2 rounded" />
      {/* <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, panImage: file });
              }} className="w-full border px-3 py-2 rounded" /> */}
    </div>

    <div>
      <label className="block font-medium mb-1">Address Proof *</label>
      <select
      value={formData.addressProof}
      onChange={(e)=>setFormData({...formData, addressProof:e.target.value})}
      className="w-full border px-3 py-2 rounded">
        <option value="null">select address proof</option>
        <option value="AADHAR_CARD">Aadhar Card</option>
        <option value="RATION_CARD">Ration Card</option>
        <option value="TELEPHONE_BILL">Telephone Bill</option>
        <option value="BANK_PASSBOOK">BankPass Book</option>
        <option value="ELECTRICITY_BILL">Electricity Bill</option>
        <option value="LEASE_OR_LICENSE_AGREEMENT">Lease Or License Aggrement</option>
      </select>
    </div>

    <div>
      <label className="block font-medium mb-1">Address Proof Image</label>
      <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, address: file });
              }} className="w-full border px-3 py-2 rounded" />
      {/* <input type="file" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFormData({ ...formData, address: file });
              }} className="w-full border px-3 py-2 rounded" /> */}
    </div>

    {/* <div>
      <label className="block font-medium mb-1">Incorporation Date *</label>
      <input type="date" value={formData.incorporationDate} onChange={(e)=>setFormData({...formData, incorporationDate:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div> */}

    <div>
      <label className="block font-medium mb-1">Commission</label>
      <input type="text" value={formData.commission} onChange={(e)=>setFormData({...formData, commission:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    <div>
      <label className="block font-medium mb-1">Status *</label>
      <select
      value={formData.isStatus}
      onChange={(e)=>setFormData({...formData, isStatus:e.target.value})}
      className="w-full border px-3 py-2 rounded">
        <option value="null">select status</option>
        <option value="approved">approved</option>
        <option value="pending">pending</option>
      </select>
    </div>

    <div>
      <label className="block font-medium mb-1">Document Verify *</label>
      <select 
      value={formData.isVerified}
    onChange={(e) => setFormData({ ...formData, isVerified: e.target.value })} 
    className="w-full border px-3 py-2 rounded">
        <option value="null">select document</option>
        <option value="true">Verified</option>
        <option value="false">Not Verified</option>
      </select>
    </div>

    <div className="md:col-span-2">
      <label className="block font-medium mb-1">Personal Address *</label>
      <input type="text" value={formData.personalAddress} onChange={(e)=>setFormData({...formData, personalAddress:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    {/* <div>
      <label className="block font-medium mb-1">Latitude *</label>
      <input type="text" value={formData.latitude} onChange={(e)=>setFormData({...formData, latitude:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Longitude *</label>
      <input type="text" value={formData.longitude} onChange={(e)=>setFormData({...formData, longitude:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div> */}

    <div>
      <label className="block font-medium mb-1">State *</label>
      <input type="text" value={formData.state} onChange={(e)=>setFormData({...formData, state:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="Uttar Pradesh" />
    </div>

    <div>
      <label className="block font-medium mb-1">City *</label>
      <input type="text" value={formData.city} onChange={(e)=>setFormData({...formData, city:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="Noida" />
    </div>

    <div>
      <label className="block font-medium mb-1">Area Code *</label>
      <input type="text" value={formData.areaCode} onChange={(e)=>setFormData({...formData, areaCode:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="201301" />
    </div>

    <div>
      <label className="block font-medium mb-1">Street *</label>
      <input type="text" value={formData.street} onChange={(e)=>setFormData({...formData, street:e.target.value})} className="w-full border px-3 py-2 rounded" placeholder="E Block, Noida" />
    </div>

    <div className="md:col-span-2 border-t pt-4 mt-4">
      <h3 className="font-semibold text-lg mb-2">Bank Details</h3>
    </div>

    <div>
      <label className="block font-medium mb-1">Branch Name *</label>
      <input type="text" value={formData.branchName} onChange={(e)=>setFormData({...formData, branchName:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Bank Account *</label>
      <input type="text" value={formData.bankAccount} onChange={(e)=>setFormData({...formData, bankAccount:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">IFSC Code *</label>
      <input type="text" value={formData.ifsccode} onChange={(e)=>setFormData({...formData, ifsccode:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Beneficiary Name *</label>
      <input type="text" value={formData.beneficiary} onChange={(e)=>setFormData({...formData, beneficiary:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">UPI Address</label>
      <input type="text" value={formData.upiaddress} onChange={(e)=>setFormData({...formData, upiaddress:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    {/* <div className="md:col-span-2 border-t pt-4 mt-4">
      <h3 className="font-semibold text-lg mb-2">Shop Details</h3>
    </div> */}

    {/* <div>
      <label className="block font-medium mb-1">Opening Time *</label>
      <input type="time" value={formData.openingtime} onChange={(e)=>setFormData({...formData, openingtime:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Closing Time *</label>
      <input type="time" value={formData.closingtime} onChange={(e)=>setFormData({...formData, closingtime:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Delivery Charges</label>
      <input type="number" value={formData.deliveryCharge} onChange={(e)=>setFormData({...formData, deliveryCharge:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>
    <div>
      <label className="block font-medium mb-1">Packing Charges</label>
      <input type="number" value={formData.packingCharge} onChange={(e)=>setFormData({...formData, packingCharge:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div> */}

    {/* <div className="md:col-span-2">
      <label className="block font-medium mb-1">Opening Days *</label>
      <div className="flex flex-wrap gap-2">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(day => (
          <span key={day} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">{day}</span>
        ))}
      </div>
    </div> */}

    {/* <div>
      <label className="block font-medium mb-1">Holidays</label>
      <input type="date" value={formData.holiday} onChange={(e)=>setFormData({...formData, holiday:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div>

    <div>
      <label className="block font-medium mb-1">Closing Days</label>
      <input type="text" value={formData.closingDay} onChange={(e)=>setFormData({...formData, closingDay:e.target.value})} className="w-full border px-3 py-2 rounded" />
    </div> */}


  </div>

  <div className="mt-6">
    <button type="button" onClick={handelUpdate} className="bg-[#232f3e]  hover:bg-[#404d5e]  text-white px-6 py-2 rounded">
      Update
    </button>
  </div>
</div>

    </div>
  );
};


export default UpdateSellerlist;
