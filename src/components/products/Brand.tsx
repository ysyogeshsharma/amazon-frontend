

"use client";
import React from "react";
import PageBreadcrumb from "../common/PageBreadcrumb";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
 
interface SectionCategoryProps {
  showBrandActive: () => void;
}
 
const brandData = [
  { name: "Adya Organics h", status: "Inactive" },
  { name: "ADYA ORGANICS", status: "Active" },
  { name: "Nature 4 Nature", status: "Inactive" },
  { name: "Nature4Nature", status: "Inactive" },
  { name: "HOMEFOIL", status: "Inactive" },
  { name: "Sennheiser", status: "Active" },
  { name: "M/S VISHAL TRADERS", status: "Active" },
  { name: "Okaya EV Pvt Ltd", status: "Active" },
  { name: "olele", status: "Inactive" },
  { name: "JUNGLE STING", status: "Active" },
];
 
const Brand = ({ showBrandActive }: SectionCategoryProps) => {

  return (
    <>
        <PageBreadcrumb pageTitle="Brand" />
        <table className="min-w-full border border-gray-300 dark:border-gray-600 overflow-hidden bg-[#f5f5f5] dark:bg-[#404d5e] rounded">
        <thead>
        <tr className="bg-[#101828] text-white text-left">
        <th className="px-4 py-2">Serial No.</th>
        <th className="px-4 py-2">Brand Name</th>
        <th className="px-4 py-2">Status</th>
        <th className="px-4 py-2">Action</th>
        </tr>
        </thead>
        <tbody>
             {brandData.map((brand, index) => (
        <tr
             key={index}
            className={index % 2 === 0 ? "bg-[#f5f5f5] dark:bg-[#404d5e]" : "bg-[#d9d9d9] dark:bg-[#394049]"}
        >
        <td className="px-4 py-2">{index + 1}</td>
        <td className="px-4 py-2">{brand.name}</td>
        <td className="px-4 py-2 text-gray-600 dark:text-gray-200">{brand.status}</td>
        <td className="px-4 py-2 flex items-center space-x-3">
        <button className="text-black hover:text-gray-600 text-xl dark:text-gray-200">
        <EditIcon  />
        </button>
        <button className="text-black hover:text-gray-600 text-xl dark:text-gray-200">
        <DeleteIcon />
        </button>
        </td>
        </tr>   ))}
        </tbody>
        </table>
        <div className="mt-6">
        <button

                onClick={showBrandActive}

                className="px-4 py-2 border rounded bg-[#232f3e] hover:bg-[#404d5e] text-white"
        >

                Activate Category
        </button>
        </div>
    </>
  );
};
 
export default Brand;

 