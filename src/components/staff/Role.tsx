"use client";
import React, { useState, useEffect, FormEvent } from "react";
import Cookies from "js-cookie";
import PageBreadcrumb from "../common/PageBreadcrumb";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

interface SectionRoleProps {
  showRoleAction: () => void;
}

interface RoleItem {
  id: string;
  role_name: string;
  updateByStaff: string;
  status: "Active" | "Inactive";
}

const Role = ({ showRoleAction }: SectionRoleProps) => {
  const [roleName, setRoleName] = useState<string>("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");
  const [loading, setLoading] = useState<boolean>(false);
  const [roleList, setRoleList] = useState<RoleItem[]>([]);
  const [editPopupVisible, setEditPopupVisible] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleItem | null>(null);
  const [editStatus, setEditStatus] = useState<"Active" | "Inactive">("Active");
  const [editName, setEditName] = useState<string>("");

  useEffect(() => {
    fetchRoles();
  }, []);



  useEffect(() => {
    if (selectedRole) {
      setEditName(selectedRole.role_name);
      setEditStatus(selectedRole.status);
    }
  }, [selectedRole]);


  const fetchRoles = async () => {
    const token = Cookies.get("token");
    if (!token) {
      toast.error("No authentication token found. Please log in.");
      return;
    }

    const operations = {
      query: `
        query GetAllRole {
          getAllRole {
            id
            role_name
            updateByStaff
            status
          }
        }
      `,
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/graphql`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(operations),
      });

      const result = await res.json();
      if (res.ok && result?.data?.getAllRole) {
        setRoleList(result.data.getAllRole);
      } else {
        toast.error(result?.errors?.[0]?.message || "Failed to fetch roles");
      }
    } catch (error) {
      console.error("Fetch roles error:", error);
      toast.error("Network or server error while fetching roles");
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    // if (!roleName.trim()) {
    //   toast.error("Role name is required");
    //   return;
    // }

    setLoading(true);

    const token = Cookies.get("token");
    if (!token) {
      toast.error("No authentication token found. Please log in.");
      setLoading(false);
      return;
    }

    const operations = {
      query: `
        mutation AddRole($input: CreateRoleInput!) {
          addRole(input: $input) {
            role_name
            updateByStaff
            status
          }
        }
      `,
      variables: {
        input: {
          role_name: roleName,
          status: status,
        },
      },
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/graphql`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(operations),
      });

      const result = await res.json();
      if (res.ok && result?.data?.addRole) {
        toast.success("Role added successfully!");
        setRoleName("");
        setStatus("Active");
        fetchRoles();
      } else {
        toast.error(result?.errors?.[0]?.message || "Failed to add role");
      }
    } catch (error) {
      console.error("Add role error:", error);
      toast.error("Network or server error while adding role");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string, newStatus: "Active" | "Inactive", newName: string) => {
    const token = Cookies.get("token");
    if (!token) {
      toast.error("No authentication token found. Please log in.");
      return;
    }

    const operations = {
      query: `
          mutation UpdateRole($updateRoleId: ID!, $status: String!, $role_name: String!) {
        updateRole(id: $updateRoleId, status: $status, role_name: $role_name) {
          id
          role_name
          updateByStaff
          createdAt
          updatedAt
          status
        }
      }
    `,
      variables: {
        updateRoleId: id,
        status: newStatus,
        role_name: newName,
      },
    };

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/graphql`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(operations),
      });

      const result = await res.json();
      if (res.ok && result?.data?.updateRole) {
        toast.success("Role updated successfully!");
        fetchRoles();
        setEditPopupVisible(false);
      } else {
        toast.error(result?.errors?.[0]?.message || "Failed to update role");
      }
    } catch (error) {
      console.error("Update role error:", error);
      toast.error("Network or server error while updating role");
    }
  };

  const toggleStatus = () => {
    setStatus((prev) => (prev === "Active" ? "Inactive" : "Active"));
  };

 const handleDelete = async (id: string) => {
  if (!confirm("Are you sure you want to delete this role?")) return;

  const token = Cookies.get("token");
  if (!token) {
    toast.error("No authentication token found. Please log in.");
    return;
  }

  const operations = {
    query: `
      mutation DeleteRole($deleteRoleId: ID!) {
        deleteRole(id: $deleteRoleId)
      }
    `,
    variables: {
      deleteRoleId: id,
    },
  };

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/graphql`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(operations),
    });

    const result = await res.json();

    if (result.data?.deleteRole === false) {
      toast.success("Role deleted successfully!");
    fetchRoles()
    } else {
      toast.error("Failed to delete role");
    }

  } catch (error) {
    console.error("Delete role error:", error);
    toast.error("Network or server error while deleting role");
  }
};


  return (
    <div>
      <ToastContainer />
      <PageBreadcrumb pageTitle="Role" />
      <div>
        <div className="flex mb-6 justify-end gap-4">
          <button className="font-medium gap-2 rounded transition px-4 py-2 text-sm bg-[#232f3e] text-white shadow-theme-xs hover:bg-[#404d5e]">
            Create new role
          </button>
          <button
            onClick={showRoleAction}
            className="font-medium gap-2 rounded transition px-4 py-2 text-sm bg-[#232f3e] text-white shadow-theme-xs hover:bg-[#404d5e]"
          >
            Add Permission
          </button>
        </div>

        <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded">
          <form onSubmit={handleSave}>
            <div className="grid md:grid-cols-2 gap-6 items-start mb-6">
              <div>
                <label className="block font-semibold mb-2 text-gray-700 dark:text-white">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  placeholder="Enter Name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                />
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4">
                <label className="font-semibold text-gray-700 dark:text-white">Status</label>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={status === "Active"}
                    onChange={toggleStatus}
                    className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-400"
                  />
                  <span className="text-sm text-gray-700 dark:text-white">{status}</span>
                </div>
              </div>
            </div>

            <div className="overflow-auto mb-6">
              <h1 className="text-gray-700 font-bold mb-2">Role List</h1>
              <table className="w-full border text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700 text-left">
                  <tr>
                    <th className="border px-4 py-2">Role Name</th>
                    <th className="border px-4 py-2 text-center">Status</th>
                    <th className="border px-4 py-2 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {roleList.length > 0 ? (
                    roleList.map((role) => (
                      <tr key={role.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="border px-4 py-2">{role.role_name}</td>
                        <td className="border px-4 py-2 text-center">
                          {role.status}
                        </td>
                        <td className="border px-4 py-2 text-center">
                          <div className="flex justify-center items-center gap-2">
                            <button
                              type="button"   // ⬅ prevent form submission
                              className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                              onClick={() => {
                                setSelectedRole(role);
                                setEditStatus(role.status);
                                setEditPopupVisible(true);
                              }}
                            >
                              <EditIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            </button>

                            <button
                              type="button"   // ⬅ prevent form submission
                              className="p-1 rounded hover:bg-red-100 dark:hover:bg-red-600 transition"
                              onClick={() => handleDelete(role.id)}
                            >
                              <DeleteIcon className="w-5 h-5 text-red-500 dark:text-red-300" />
                            </button>

                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        className="border px-4 py-2 text-center"
                        colSpan={3}
                      >
                        No roles found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="bg-black text-white px-6 py-2 rounded hover:bg-gray-700 transition disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Edit Popup */}
      {editPopupVisible && selectedRole && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white rounded p-6 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">Edit Role</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleUpdate(selectedRole.id, editStatus, editName);
              }}
            >
              <div className="mb-4">
                <label className="block font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>

              <div className="mb-4 flex items-center gap-2">
                <label className="font-medium">Status</label>
                <input
                  type="checkbox"
                  checked={editStatus === "Active"}
                  onChange={() =>
                    setEditStatus((prev) =>
                      prev === "Active" ? "Inactive" : "Active"
                    )
                  }
                />
                <span>{editStatus}</span>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditPopupVisible(false)}
                  className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Role;
