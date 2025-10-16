'use client';
import React, { useEffect, useState } from 'react';
import PageBreadcrumb from '../common/PageBreadcrumb';
import axiosInstance from '@/lib/config/axiosInstance';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Trash2,Pencil } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import Image from 'next/image';

interface Banner {
  id: string;
  bannerlink: string;
  bannerimage: string;
  resStatus: string;
  resMessage: string;
}

type BannerType = {
  id: string;
  bannerlink: string;
  bannerimage: string;
  resStatus?: string;
  resMessage?: string;
};
type DeleteBannerResponse = {
  data: {
    deleteBanner: {
      id: string;
      resStatus: string;
      resMessage: string;
    };
  };
};

interface ShowBannerProps {
  showListAction: () => void;
}

const ShowBannerImages = ({showListAction }: ShowBannerProps) => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(false);
  const [editBanner, setEditBanner]=useState<Banner | null>(null)
  const [updatedLink, setUpdatedLink]=useState('')
  const [updatedImage, setUpdatedImage]=useState<File | null>(null)

  void showListAction;

useEffect(() => {
  const fetchBanners = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.post<{
        data: {
          getAllBanner: BannerType[]; 
        };
      }>('/graphql', {
        query: `
          query {
            getAllBanner {
              id
              bannerlink
              bannerimage
              resStatus
              resMessage
            }
          }
        `,
      });

      const result = response.data?.data?.getAllBanner;

      if (Array.isArray(result)) {
        const normalized = result.map((b): Banner => ({
    ...b,
    resStatus: b.resStatus || '',    
    resMessage: b.resMessage || '',  
  }));
        setBanners(normalized);
      } else {
        alert('Unexpected response format.');
      }
    } catch (error) {
      console.error('Fetch error:', error);
      alert('Failed to fetch banners.');
    } finally {
      setLoading(false);
    }
  };

  fetchBanners();
}, []);


  const handleDelete = async (id: string) => {
    const confirmDelete = confirm('Are you sure you want to delete this banner?');
    if (!confirmDelete) return;

    // Optimistic UI update
    const previousBanners = [...banners];
    setBanners(prev => prev.filter(banner => String(banner.id) !== String(id)));

    try {
      const response = await axiosInstance.post<DeleteBannerResponse>('/graphql', {
        query: `
          mutation DeleteBanner($deleteBannerId: ID!) {
            deleteBanner(id: $deleteBannerId) {
              id
              resStatus
              resMessage
            }
          }
        `,
        variables: {
          deleteBannerId: id,
        },
      });

      const result = response.data?.data?.deleteBanner;

      if (result?.resStatus !== 'SUCCESS') {
        alert(result?.resMessage || 'Failed to delete.');
        setBanners(previousBanners);
      } else {
        alert('Banner deleted successfully.');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Error occurred while deleting.');
      setBanners(previousBanners);
    }
  };

  const handleUpdate = (banner: Banner) => {
    setEditBanner(banner);
    setUpdatedLink(banner.bannerlink);
    setUpdatedImage(null); // reset image
  };

  const submitUpdate = async () => {
    if (!editBanner) return;
    
  setEditBanner(null);

    const formData = new FormData();
    formData.append('operations', JSON.stringify({
      query: `
        mutation UpdateBanner($updateBannerId: ID!, $bannerlink: String, $bannerimage: Upload) {
          updateBanner(id: $updateBannerId, bannerlink: $bannerlink, bannerimage: $bannerimage) {
            id
            bannerlink
            bannerimage
            resStatus
            resMessage
          }
        }
      `,
      variables: {
        updateBannerId: editBanner.id,
        bannerlink: updatedLink,
        bannerimage: null,
      }
    }));

    formData.append('map', JSON.stringify({ '1': ['variables.bannerimage'] }));
    if (updatedImage) formData.append('1', updatedImage);

    try {
      const res = await axiosInstance.post<{data: { updateBanner: Banner }}>('/graphql', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const result = res.data?.data?.updateBanner;
      if (result?.resStatus === 'SUCCESS') {
        alert('Banner updated');
        setBanners(banners.map(b => b.id === result.id ? { ...b, bannerlink: result.bannerlink, bannerimage: result.bannerimage } : b));
        setEditBanner(null);
      } else {
        alert(result?.resMessage || 'Update failed');
      }
    } catch (err:unknown) {
      console.log("unknowen error", err)
      alert('Update error');
    }
  };

  return (
    <div>
      <PageBreadcrumb pageTitle="Banner List" />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-1">
        <div className="space-y-6">
          <div className="overflow-hidden rounded border border-gray-300 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
            <div className="max-w-full overflow-x-auto">
              <div className="min-w-[920px]">
                <Table>
                  <TableHeader className="border-b border-gray-100 bg-[#d9d9d9] dark:bg-[#101828] dark:border-white/[0.05]">
                    <TableRow>
                      <TableCell isHeader className="px-5 py-3 text-black text-start text-theme-lg">Banner Name</TableCell>
                      <TableCell isHeader className="px-5 py-3 text-black text-center text-theme-lg">Banner Image</TableCell>
                      <TableCell isHeader className="px-5 py-3 text-black text-start text-theme-lg">Status</TableCell>
                      <TableCell isHeader className="px-5 py-3 text-black text-start text-theme-lg">Action</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-4 text-gray-500 italic">
                          Loading banners...
                        </TableCell>
                      </TableRow>
                    )}
                    {!loading && banners.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center py-4 text-gray-400 italic">
                          No banners found.
                        </TableCell>
                      </TableRow>
                    )}
                    {!loading && banners.map((banner) => (
                      <TableRow key={banner.id} className="border-b border-gray-400 dark:border-white/[0.05]">
                        <TableCell className="px-5 py-3">{banner.bannerlink}</TableCell>
                        <TableCell className="px-5 py-3">
                          <Image src={`${process.env.NEXT_PUBLIC_API_URL}${banner.bannerimage}`} alt="banner" width={600} height={170} className="w-full h-40 object-cover" />
                        </TableCell>
                        <TableCell className="px-5 py-3">Done</TableCell>
                        <TableCell className="px-4 py-3 text-theme-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  onClick={() => handleDelete(banner.id)}
                                  className="bg-[#232f3e] hover:bg-[#404d5e] text-white font-bold py-1.5 px-1.5 rounded"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                                
                              </TooltipTrigger>
                              <TooltipContent>
                                <span>Delete</span>
                              </TooltipContent>
                            </Tooltip>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <button
                                  onClick={() => handleUpdate(banner)}
                                  className="bg-[#232f3e] hover:bg-[#404d5e] text-white font-bold py-1.5 px-2 rounded"
                                >
                                  <Pencil className="w-3 h-3" />
                                </button>
                                
                              </TooltipTrigger>
                              <TooltipContent>
                                <span>Update</span>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                 {editBanner && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
                  <div className="bg-white rounded shadow-lg p-6 w-full max-w-md">
                    <h2 className="text-lg font-semibold mb-4">Update Banner</h2>
                    <input
                      className="w-full mb-3 border p-2"
                      value={updatedLink}
                      onChange={(e) => setUpdatedLink(e.target.value)}
                      placeholder="Banner Link"
                    />
                    <input
                      type="file"
                      className="w-full mb-3 border p-2"
                      onChange={(e) => {
                        if (e.target.files) setUpdatedImage(e.target.files[0]);
                      }}
                    />
                    <div className="flex justify-end gap-2">
                      <button onClick={() => setEditBanner(null)} className="px-4 py-2 bg-gray-300 rounded">Cancel</button>
                      <button onClick={submitUpdate} className="px-4 py-2 bg-[#232f3e] hover:bg-[#404d5e] text-white rounded">Update</button>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowBannerImages;