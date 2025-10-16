"use client";
import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "@/lib/config/axiosInstance";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
 
interface Staff {
  id: string;
  username: string;
  email: string;
  name: string;
  contactNo: string;
  roles: string[];
  roleId: string;
  roleName: string;
  status: string;
  updateByStaff: string | null;
}
 
interface GetAllStaffResponse {
  data: {
    getAllStaff: Staff[];
  };
}
 
interface Props {
  showStafflistAction: () => void;
}
 
const StaffList = ({ showStafflistAction }: Props) => {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  void showStafflistAction;
 
  const fetchStaff = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.post<GetAllStaffResponse>("/graphql", {
        query: `
          query GetAllStaff {
            getAllStaff {
              id
              username
              email
              name
              contactNo
              roles
              roleId
              roleName
              status
              updateByStaff
            }
          }
        `,
      });
 
      const result = response.data?.data?.getAllStaff;
      if (result) {
        setStaffList(result);
      }
    } catch (error) {
      console.error("Error fetching staff:", error);
    } finally {
      setLoading(false);
    }
  }, []);
 
  useEffect(() => {
    fetchStaff();
  }, [fetchStaff]);
 
  const filteredList = staffList.filter(
    (item) =>
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase())
  );
 
  return (
    <div className="bg-gray-100 dark:bg-gray-700 p-4 md:p-6 rounded">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Staff list</h2>
        <input
          type="text"
          placeholder="Search User"
          className="border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring focus:border-blue-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
 
      <div className="overflow-auto">
        <table className="w-full border border-collapse text-sm">
          <thead className="bg-gray-100 dark:bg-gray-700 text-black">
            <tr>
              <th className="border px-4 py-2 text-left">Serial No.</th>
              <th className="border px-4 py-2 text-left">Name</th>
              <th className="border px-4 py-2 text-left">Email</th>
              <th className="border px-4 py-2 text-left">Contact</th>
              <th className="border px-4 py-2 text-left">Status</th>
              <th className="border px-4 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : filteredList.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              filteredList.map((staff, index) => (
                <tr
                  key={staff.id}
                  className={index % 2 === 0 ? "bg-white dark:bg-gray-700" : "bg-gray-100 dark:bg-gray-800"}
                >
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{staff.name || staff.username}</td>
                  <td className="border px-4 py-2">{staff.email}</td>
                  <td className="border px-4 py-2">{staff.contactNo}</td>
                  <td className="border px-4 py-2">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-semibold ${
                        staff.status === "Active"
                          ? "bg-black text-white"
                          : "bg-gray-700 text-white"
                      }`}
                    >
                      {staff.status}
                    </span>
                  </td>
                  <div className="border px-4 py-2 flex gap-2 items-center">
                      <EditIcon className="text-black hover:text-gray-700"/>
                      <DeleteIcon className="text-black hover:text-gray-700"/>
                  </div>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
 
export default StaffList;
 

