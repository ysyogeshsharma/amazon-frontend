// "use client";
// import React from "react";

// interface sectionroleprops{
//   showStaffList:()=> void;
// }
// const StaffList = ({ showStaffList }: sectionroleprops) => {
// void showStaffList;
//   return (
//     <div>
//         <h2>Staffffffffffffffff page list</h2>
//     </div>
//   );
// };


// export default StaffList;

"use client";
import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "@/lib/config/axiosInstance";
import { Eye, Trash2 } from "lucide-react";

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
  showStaffList: () => void;
}

const StaffList = ({ showStaffList }: Props) => {
  const [staffList, setStaffList] = useState<Staff[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  void showStaffList;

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
    <div className="bg-gray-100 p-4 md:p-6 min-h-screen rounded shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">User list</h2>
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
          <thead className="bg-blue-900 text-white">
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
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}
                >
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{staff.name || staff.username}</td>
                  <td className="border px-4 py-2">{staff.email}</td>
                  <td className="border px-4 py-2">{staff.contactNo}</td>
                  <td className="border px-4 py-2">
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-semibold ${
                        staff.status === "Active"
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {staff.status}
                    </span>
                  </td>
                  <td className="border px-4 py-2 flex gap-2 items-center">
                    <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full">
                      <Eye size={16} />
                    </button>
                    <button className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4">
        <div className="text-sm text-gray-600">Page 1 of 1</div>
        <div className="text-sm text-gray-600">Created by: ENS Enterprises</div>
      </div>
    </div>
  );
};

export default StaffList;
