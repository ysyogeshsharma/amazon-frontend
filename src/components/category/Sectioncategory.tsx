"use client"
import React, { FormEvent, useState } from 'react';
import PageBreadcrumb from "../common/PageBreadcrumb";
import Label from '../form/Label';
import Input from '../form/input/InputField';
import FileInput from '../form/input/FileInput';
import Button from '../ui/button/Button';
import { toast } from 'react-toastify';
import axiosInstance from '@/lib/config/axiosInstance';
import Image from 'next/image';
import categoryImg from "@/assets/carousel.png";
import Cookies from 'js-cookie';   
 
 
interface sectioncategoryprops {
  showListAction: () => void;
}
 
const Sectioncategory = ({ showListAction }: sectioncategoryprops) => {
  const [categoryName, setCategoryName] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

      const token = Cookies.get('token');
 
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    console.log("file", file);
 
    if (file) {
      setImage(file);
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
    }
  };
 
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
 
    if (!categoryName || !image) {
      toast.info("Please fill in all fields and upload an image.");
      return;
    }
 
    setLoading(true);
 
    const operations = {
      query: `
        mutation AddHomeSectionCategory($input: HomePageSectionCategoryInput!) {
          addHomeSectionCategory(input: $input) {
            id
            categoryname
          }
        }
      `,
      variables: {
        input: {
          categoryname: categoryName,
          categoryimage: null,
        },
      },
    };
 
    const map = {
      "0": ["variables.input.categoryimage"],
    };
 
    const formData = new FormData();
    formData.append("operations", JSON.stringify(operations));
    formData.append("map", JSON.stringify(map));
    formData.append("0", image);
 
    try {
      const response = await axiosInstance.post("/graphql", formData, {
        headers: { "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
         },
      });
 
      const result = response.data;
      toast.success("Category added successfully!");
      console.log(result);
    } catch (error: unknown) {
      console.error(error);
      toast.error("Failed to submit category.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <div>
      <PageBreadcrumb pageTitle="Section Category" />
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
     <div className="grid grid-cols-1 rounded border border-gray-300 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-6 py-5 bg-[#d9d9d9] dark:bg-white/[0.03] rounded-t-[4px] flex justify-between">
        <h2 className="text-base font-medium text-black dark:text-white/90">Section Category Section</h2>
           <button
    className="text-sm text-white bg-[#232f3e] px-3 py-1 rounded border dark:border-gray-600"
    onClick={showListAction}
  >
    View Category
  </button>
  </div>
      <form onSubmit={handleSubmit} className="space-y-6 p-5 bg-[#f5f5f5] dark:bg-[#404d5e] rounded-b-[4px]">
        <div>
          <Label>Category Name</Label>
          <Input
            type="text"
            defaultValue={categoryName}
            onChange={(e) => setCategoryName(e.target.value)}
          />
        </div>
        <div>
          <Label>Category Image</Label>
          <FileInput
            className="custom-class"
            name=""
            onChange={handleImageChange}
          />
        </div>
        <div className="flex justify-center">
          <Button size="sm" variant="primary">
            {loading ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
      </form>
  </div>
 
  <div className="space-y-6 overflow-hidden">
      <div className="rounded border border-gray-300 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="px-6 py-5 bg-[#d9d9d9] dark:bg-white/[0.03] rounded-t-[4px] flex justify-between">
      <h2 className="text-base font-medium text-black dark:text-white/90">Default Image</h2>
       </div>
       <div className="w-full flex overflow-hidden rounded-b-[4px]">
        <Image
          width={550}
          height={500}
          src={previewUrl || categoryImg}
          alt="Selected Preview"
          className="object-contain flex w-full"
        />
      </div>
      </div>
  </div>
</div>
 
    </div>
  )
}
 
export default Sectioncategory
 