

"use client";
import React, { useEffect, useState, useCallback } from "react";
import axiosInstance from "@/lib/config/axiosInstance";
import {Trash, View } from 'lucide-react';
import PageBreadcrumb from "../common/PageBreadcrumb";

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

interface SectionCategoryProps {
  showSellerlist: (id:string) => void;
}


const SellerList = ({ showSellerlist }: SectionCategoryProps) => {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  void showSellerlist;
  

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
        variables: {
          pagination: { page, limit },
          search: searchTerm,
        },
      });

      const result = response.data?.data?.getAllSellers;
      if (result) {
        setSellers(result.data);
        setTotalPages(result.pagination.totalPages);
      }
    } catch (err) {
      console.error("Error fetching sellers:", err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, searchTerm]);

  useEffect(() => {
    fetchSellers();
  }, [fetchSellers]);

  const handleSearch = () => {
    setPage(1);
    setSearchTerm(searchInput.trim().toLowerCase());
  };

  const isMatch = (seller: Seller) => {
    if (!searchTerm) return false;
    const term = searchTerm.toLowerCase();
    return (
      seller.name.toLowerCase().includes(term) ||
      seller.email.toLowerCase().includes(term) ||
      seller.businessName.toLowerCase().includes(term)
    );
  };
 

  return (
    <div>
        <PageBreadcrumb pageTitle="Seller list"/>
      <div className="flex mb-6 items-right justify-end">
      
        <div className="flex gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search......"
            className="border border-gray-200 p-2 rounded"
          />
          <button
            onClick={handleSearch}
            className="px-4 py-2 border border-gray-400 rounded bg-[#232f3e] text-white dark:text-gray-100"
          >
            Search
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading sellers...</p>
      ) : (
        <>
          <div className="rounded w-full border border-gray-300 text-sm overflow-x-scroll">
            <table className="w-full overflow-hidden rounded min-w-[650px]">
              <thead className="bg-gray-100 dark:bg-gray-600">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Business</th>
                  <th className="p-2 border">GST</th>
                  <th className="p-2 border">Status</th>
                  <th className="p-2 border">Verified</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((seller) => {
                  const highlight = isMatch(seller);
                  return (
                    <tr
                      key={seller.id}
                      className={`hover:bg-gray-50 dark:hover:bg-gray-600 ${
                        highlight ? "bg-yellow-100 font-semibold" : ""
                      }`}
                    >
                      <td className="p-2 border text-center">{seller.id}</td>
                      <td className="p-2 border text-center">{seller.name}</td>
                      <td className="p-2 border text-center">{seller.email}</td>
                      <td className="p-2 border text-center">{seller.businessName}</td>
                      <td className="p-2 border text-center">{seller.gstNumber}</td>
                      <td className="p-2 border text-center">
                        <div className="border px-2 py-1 uppercase tracking-tighter text-[12px] rounded bg-[#232f3e] text-gray-100 inline-block">
                          {seller.status}
                        </div>
                      </td>
                      <td className="p-2 border text-center">
                        {seller.isVerified ? "Yes" : "No"}
                      </td>
                      <td className="p-2 border text-center">
                       <div className="flex justify-center gap-1">
                          <button
                            onClick={()=>showSellerlist(seller.id)}
                            className={"bg-[#232f3e] text-white font-bold py-1.5 px-1.5 rounded ml-2"}
                          >
                             <View className="w-3 h-3" />
                          </button>
                        
                         <button
                            onClick={() => {}}
                            className={"bg-[#232f3e] text-white font-bold py-1.5 px-1.5 rounded ml-2"}
                          >
                             <Trash className="w-3 h-3" />
                          </button>
                       </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
            <button
              onClick={() => setPage(1)}
              disabled={page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              &laquo;
            </button>
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Previous
            </button>

            <span className="mx-2">
              Page <span className="font-semibold">{page}</span> of{" "}
              <span className="font-semibold">{totalPages}</span>
            </span>

            <div className="flex items-center gap-2">
              <span>| Go to page:</span>
              <input
                type="number"
                min={1}
                max={totalPages}
                value={page}
                onChange={(e) => {
                  const newPage = Math.max(1, Math.min(totalPages, Number(e.target.value)));
                  setPage(newPage);
                }}
                className="w-16 border px-2 py-1 rounded"
              />
            </div>

            <button
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
            <button
              onClick={() => setPage(totalPages)}
              disabled={page === totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              &raquo;
            </button>

            <div className="ml-4">
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1); // Reset page
                }}
                className="border rounded px-2 py-1"
              >
                {[5, 10, 20, 50].map((value) => (
                  <option key={value} value={value} className="dark:text-gray-200 dark:bg-gray-600">
                    Show {value}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SellerList;
