
"use client";
import React, { useState, FormEvent } from "react";
import Link from "next/link";
import Button from "../ui/button/Button";

export default function SignUpForm() {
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
        mutation RegisterSeller($input: RegisterSellerInput!) {
          registerSeller(input: $input) {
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
            status
            isVerified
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
    } catch (error) {
      console.error("Upload Error:", error);
    } finally {
      setLoading(false);
    }
  };
 

  return (
  <div className="space-y-4 max-w-2xl mx-auto my-6 border p-5 rounded bg-[#d9d9d996]">
    <div className="mb-5 sm:mb-8 flex flex-col text-center">
            <h1 className="font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Seller Sign up
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Please fill in the details below to register as a seller.
            </p>
          </div>
      <form onSubmit={handleSubmit} >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              className="w-full border border-gray-400 rounded p-2"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            GST Image
          </label>
          <input type="file" name="gstimage" onChange={handleFileChange} className="w-full border border-gray-400 rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            PAN Image<span className="text-red-500">*</span>
          </label>
          <input type="file" name="panimage" onChange={handleFileChange} className="w-full border border-gray-400 rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Address Proof<span className="text-red-500">*</span>
          </label>
          <select
            name="addressproff"
            value={form.addressproff}
            onChange={handleInputChange}
            className="w-full border border-gray-400 rounded p-2 dark:text-gray-300 dark:bg-gray-800"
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
          <input type="file" name="addressimage" onChange={handleFileChange} className="w-full border border-gray-400 rounded p-2" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Company Logo<span className="text-red-500">*</span>
          </label>
          <input type="file" name="companylogo" onChange={handleFileChange} className="w-full border border-gray-400 rounded p-2" />
        </div>
        </div>
        <div className="flex items-center gap-3 pt-4">
                  <p className="inline-block font-sm text-gray-500 dark:text-gray-400">
                    By creating an account means you agree to the{" "}
                    <span className="text-gray-800 dark:text-white/90">
                      Terms and Conditions,
                    </span>
                    and our
                    <span className="text-gray-800 dark:text-white">
                      Privacy Policy
                    </span>
                    <Link href="/sellersignup" className="text-brand-500 hover:text-brand-600 dark:text-brand-400 ml-2 text-sm underline">
                Sign In
                </Link>
                  </p>
                 
                </div>
<div className="flex justify-center pt-6">
          <Button className="w-full" size="sm" disabled={loading}>
                  {loading ? "Regestering..." : "Regester"}
                </Button>
        </div>

      </form>
      

       
  </div>
  );
}
