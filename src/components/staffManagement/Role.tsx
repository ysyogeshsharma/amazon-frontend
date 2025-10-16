// "use client";
// import React from "react";

// interface sectionroleprops{
//   showRoleList:()=> void;
// }
// const Role = ({ showRoleList }: sectionroleprops) => {
// void showRoleList;
//   return (
//     <div>
//         <h2>Role Management page list</h2>
//     </div>
//   );
// };


// export default Role;

"use client";
import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "@/lib/config/axiosInstance";
import PageBreadcrumb from "../common/PageBreadcrumb";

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

const Role = ({ showRoleList }: SectionRoleProps) => {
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
      <PageBreadcrumb pageTitle="Seller list" />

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
  );
};

export default Role;
