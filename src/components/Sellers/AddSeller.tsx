"use client";
import React, { useState, FormEvent } from "react";
import PageBreadcrumb from "../common/PageBreadcrumb";
import { toast } from 'react-toastify';
import { ToastContainer } from 'react-toastify';



interface SectionCategoryProps {
  showAddSeller: () => void;
}

const AddSeller = ({ showAddSeller }: SectionCategoryProps) => {
  const [form, setForm] = useState({
    name: "",
    businessName: "",
    email: "",
    contact: "",
    gstNumber: "",
    panNumber: "",
    panname: "",
    addressproff: "",
  });
  void showAddSeller;
  const [files, setFiles] = useState<{
    gstimage: File | null;
    panimage: File | null;
    addressimage: File | null;
    companylogo: File | null;
  }>({
    gstimage: null,
    panimage: null,
    addressimage: null,
    companylogo: null,
  });

  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files: selectedFiles } = e.target;
    if (selectedFiles?.[0]) {
      setFiles((prev) => ({ ...prev, [name]: selectedFiles[0] }));
    }
  };

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setLoading(true);

  const operations = {
    query: `
      mutation AddSeller($input: AddSellerInput!) {
        AddSeller(input: $input) {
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
        }
      }
    `,
    variables: {
      input: {
        ...form,
        gstimage: null,
        panimage: null,
        addressimage: null,
        companylogo: null,
      },
    },
  };

  const map: Record<string, string[]> = {};
  const uploadFiles: [string, File][] = [];

  let index = 0;
  for (const [key, file] of Object.entries(files)) {
    if (file) {
      const idx = index.toString();
      map[idx] = [`variables.input.${key}`];
      uploadFiles.push([idx, file]);
      index++;
    }
  }

  const formData = new FormData();
  formData.append("operations", JSON.stringify(operations));
  formData.append("map", JSON.stringify(map));
  for (const [idx, file] of uploadFiles) {
    formData.append(idx, file);
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/graphql`, {
      method: "POST",
      body: formData,
    });

    const result = await res.json();
    console.log("AddSeller response:", result);

    if (res.ok && result?.data) {
      toast.success("Seller added successfully!");

      // ✅ Clear form fields after success
      setForm({
        name: "",
        businessName: "",
        email: "",
        contact: "",
        gstNumber: "",
        panNumber: "",
        panname: "",
        addressproff: "",
      });

      setFiles({
        gstimage: null,
        panimage: null,
        addressimage: null,
        companylogo: null,
      });

      // Optionally reset file input elements using refs (if needed for UI)
      // Or use `key` prop on <input> to re-render them
    } else {
      toast.error("Something went wrong while adding the seller.");
    }
  } catch (error) {
    console.error("Upload Error:", error);
    toast.error("Network or server error during upload.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div>
      <PageBreadcrumb pageTitle="Add a new seller" />
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 rounded border p-6">
        {[
          { label: "Name", name: "name", type: "text" },
          { label: "Business name", name: "businessName", type: "text" },
          { label: "Email address", name: "email", type: "email" },
          { label: "Contact No.", name: "contact", type: "tel" },
          { label: "GST Number", name: "gstNumber", type: "text" },
          { label: "PAN Number", name: "panNumber", type: "text" },
          { label: "Name as per PAN", name: "panname", type: "text" },
        ].map(({ label, name, type }) => (
          <div key={name}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {label}<span className="text-red-500">*</span>
            </label>
            <input
              type={type}
              name={name}
              value={(form as Record<string, string>)[name]}
              onChange={handleInputChange}
              placeholder={label}
              className="w-full border rounded p-2"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            GST Image
          </label>
          <input type="file" name="gstimage" onChange={handleFileChange} className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            PAN Image<span className="text-red-500">*</span>
          </label>
          <input type="file" name="panimage" onChange={handleFileChange} className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Address Proof<span className="text-red-500">*</span>
          </label>
          <select
            name="addressproff"
            value={form.addressproff}
            onChange={handleInputChange}
            className="w-full border rounded p-2 dark:text-gray-300 dark:bg-gray-800"
          >
            <option value="">Select address proof</option>
            <option value="Aadhar Card">Aadhar Card</option>
            <option value="Telephone Bill">Telephone Bill</option>
            <option value="BankPass Book">BankPass Book</option>
            <option value="Electricity Bill">Electricity Bill</option>
            <option value="Lease Or License Aggrement">Lease Or License Aggrement</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Address Proof Image<span className="text-red-500">*</span>
          </label>
          <input type="file" name="addressimage" onChange={handleFileChange} className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Company Logo<span className="text-red-500">*</span>
          </label>
          <input type="file" name="companylogo" onChange={handleFileChange} className="w-full border rounded p-2" />
        </div>

        <div className="inline-block col-span-full">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 border rounded bg-[#232f3e] hover:bg-[#404d5e] text-white"
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </form>
      <ToastContainer position="top-right" autoClose={3000} />

    </div>
  );
};

export default AddSeller;
