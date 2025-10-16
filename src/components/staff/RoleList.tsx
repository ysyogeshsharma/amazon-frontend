
"use client";
import React, { useEffect, useState, useCallback } from "react";
import PageBreadcrumb from "../common/PageBreadcrumb";
import axiosInstance from "@/lib/config/axiosInstance";
interface RoleItem {
  id: string;
  role_name: string;
  status: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  updateByStaff: string | null;
}
 
interface GetAllRoleResponse {
  data: {
    getAllRole: RoleItem[];
  };
}
 
interface SectionRoleProps {
  showRoleList: () => void;
}
 
 
const RoleList = ({ showRoleList }: SectionRoleProps) => {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(false);
 
  const fetchRoles = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.post<GetAllRoleResponse>("/graphql", {
        query: `
          query GetAllRole {
            getAllRole {
              id
              role_name
              updateByStaff
              createdAt
              updatedAt
              status
            }
          }
        `
      });
 
      const result = response.data?.data?.getAllRole;
      if (result) {
        setRoles(result);
      }
    } catch (err) {
      console.error("Error fetching roles:", err);
    } finally {
      setLoading(false);
    }
  }, []);
 
  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <PageBreadcrumb pageTitle="" />
      <div className="flex gap-4 mb-6">
        <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-700 transition">
          Create new role
        </button>
        <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-700 transition" onClick={showRoleList}>
          Roles list
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <div className="grid md:grid-cols-2 gap-4 items-center mb-6">
          <div>
            <label className="block font-semibold mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            />
          </div>
          <div className="flex items-center gap-2 mt-6 md:mt-0">
            <label className="font-semibold">Status</label>
            <input type="checkbox" className="h-4 w-4" />
          </div>
        </div>

        <h3 className="font-semibold mb-3">Permissions</h3>
        <div className="overflow-auto">
          <table className="w-full border text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="border px-4 py-2">Roles</th>
                <th className="border px-4 py-2 text-center">Read</th>
                <th className="border px-4 py-2 text-center">Write</th>
                <th className="border px-4 py-2 text-center">Update</th>
                <th className="border px-4 py-2 text-center">Delete</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    Loading roles...
                  </td>
                </tr>
              ) : roles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    No roles found.
                  </td>
                </tr>
              ) : (
                roles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-50">
                    <td className="border px-4 py-2">{role.role_name}</td>
                    <td className="border px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <input type="checkbox" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && roles.length > 0 && (
          <p className="mt-4 text-green-600">Total roles fetched: {roles.length}</p>
        )}

        <div className="mt-6">
          <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-700 transition">
            Save
          </button>
        </div>
      </div>
    </div>


    // <div>
    //   <PageBreadcrumb pageTitle="Role List" />
    //     <table className="w-full border-collapse rounded overflow-hidden border border-gray-500 dark:border-gray-500">
    //       <thead className="bg-black rounded text-white">
    //         <tr>
    //           <th className="py-3 px-4 text-left">Serial No.</th>
    //           <th className="py-3 px-4 text-left">Name</th>
    //           <th className="py-3 px-4 text-left">Status</th>
    //           <th className="py-3 px-4 text-left">Action</th>
    //         </tr>
    //       </thead>
    //       <tbody>
    //         {roles.map((role, index) => (
    //           <tr
    //             key={role.id}
    //             className={index % 2 === 0 ? "bg-gray-100 dark:bg-gray-700" : "bg-white dark:bg-gray-800"}
    //           >
    //             <td className="py-3 px-4">{index + 1}</td>
    //             <td className="py-3 px-4">{role.name}</td>
    //             <td className="py-3 px-4">
    //               <span
    //                 className={`text-sm px-2 py-1 rounded font-semibold ${role.status === "Active"
    //                   ? "bg-green-500 text-white"
    //                   : "bg-red-500 text-white"
    //                   }`}
    //               >
    //                 {role.status}
    //               </span>
    //             </td>
    //             <td className="py-3 px-4 flex space-x-2">
    //               <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full">
    //                 <Eye size={16} />
    //               </button>
    //               <button className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full">
    //                 <Trash2 size={16} />
    //               </button>
    //             </td>
    //           </tr>
    //         ))}
    //       </tbody>
    //     </table>
    //   {/* </div> */}
    // {/* </div> */}

    // </div>
  );
};

export default RoleList;