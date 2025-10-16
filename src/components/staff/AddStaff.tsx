"use client";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/config/axiosInstance";
import PageBreadcrumb from "../common/PageBreadcrumb";
 
interface Props {
  showAddStaffAction: () => void;
}
 
interface Role {
  id: string;
  role_name: string;
}
 
const AddStaff = ({ showAddStaffAction }: Props) => {
  void showAddStaffAction;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    roleId: "",
    status: false,
  });
 
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(false);
 
  // Fetch all roles from GraphQL
  const fetchRoles = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.post<{
         data: {
            getAllRole: { id: string; role_name: string }[];
          };
      }>("/graphql", {
        query: `
          query GetAllRole {
            getAllRole {
              id
              role_name
            }
          }
        `,
      });
 
      const data = response?.data?.data?.getAllRole;
      if (data) {
        setRoles(data);
      }
    } catch (error) {
      console.error("Failed to fetch roles", error);
    } finally {
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchRoles();
  }, []);

  console.log("loading",loading)
 
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    // const { name, value, type, checked } = e.target;
    // setFormData((prev) => ({
    //   ...prev,
    //   [name]: type === "checkbox" ? checked : value,
    // }));

     const { name, value, type } = e.target;
  const isCheckbox = type === "checkbox";

  setFormData((prev) => ({
    ...prev,
    [name]: isCheckbox
      ? (e.target as HTMLInputElement).checked
      : value,
  }));
  };
 
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted Data:", formData);
 
    // TODO: Implement mutation for adding staff here
  };
 
  return (

    <div>
      <PageBreadcrumb pageTitle="Add new Staff"/>
    
    <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block font-medium text-sm mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            name="name"
            type="text"
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            required
          />
        </div>
 
        <div>
          <label className="block font-medium text-sm mb-1">
            Email address <span className="text-red-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </div>
 
        <div>
          <label className="block font-medium text-sm mb-1">
            Contact <span className="text-red-500">*</span>
          </label>
          <input
            name="contact"
            type="text"
            placeholder="Enter contact"
            value={formData.contact}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </div>
 
        <div>
          <label className="block font-medium text-sm mb-1">
            Role <span className="text-red-500">*</span>
          </label>
          <select
            name="roleId"
            value={formData.roleId}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white dark:bg-gray-800"
            required
          >
            <option value="">Select role</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.role_name}
              </option>
            ))}
          </select>
        </div>
 
        <div className="col-span-1">
          <label className="block font-medium text-sm mb-1">Status</label>
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="status"
              checked={formData.status}
              onChange={handleChange}
              className="h-4 w-4"
            />
            <span className="text-sm">Active</span>
          </div>
        </div>
      </form>
       <div className="col-span-1 mt-4 inline-block ">
          <button
            type="submit"
            className="inline-flex items-center justify-center font-medium gap-2 rounded transition w-full px-4 py-2 text-sm bg-[#232f3e] text-white shadow-theme-xs hover:bg-[#404d5e] dark:bg-[#1a1f25] dark:hover:bg-[#353e4f] disabled:bg-brand-300 "
          >
            Save
          </button>
        </div>
    </div>
    </div>
  );
};
 
export default AddStaff;
 