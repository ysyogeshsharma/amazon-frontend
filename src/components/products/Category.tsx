
"use client";
import React from "react";
import PageBreadcrumb from "../common/PageBreadcrumb";
import EditIcon from '@mui/icons-material/Edit';

interface SectionCategoryProps {
    showCategoryActive: () => void;
}


interface CategoryCardProps {
    name: string;
    status: string;
}

const categories: CategoryCardProps[] = [
    { name: "Fashion", status: "Active" },
    { name: "Grocery", status: "Active" },
    { name: "Health & Wellness", status: "Active" },
    { name: "Beauty & Personal Care", status: "Active" },
    { name: "Home & Kitchen", status: "Active" },
    { name: "Appliances", status: "Active" },
    { name: "Automotives, Components & Accessories", status: "Active" },
    { name: "Electronics", status: "Active" },
    { name: "F&B", status: "Active" },
];
const Category: React.FC<SectionCategoryProps> = ({ showCategoryActive }) => {
    showCategoryActive();

const CategoryCard: React.FC<CategoryCardProps> = ({ name, status }) => (
    <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-md hover:shadow-lg transition duration-300 ease-in-out">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{name}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-100 mb-4">
            Status:{" "}
            <span className={`font-semibold ${status === "Active" ? "text-green-600 dark:text-yellow-100" : "text-orange-500"}`}>
                {status}
            </span>
        </p>
        <div className="flex justify-between">
            <button onClick={showCategoryActive} className="bg-black text-white text-xs px-2 py-1 rounded-full hover:bg-gray-600 transition">
                View Subcategories
            </button>
            <button className="text-black dark:text-white hover:text-gray-600 text-xl">
                <EditIcon />
            </button>
        </div>
    </div>
);


    return (
        <>
            <PageBreadcrumb pageTitle="Manage Categories" />
            <div className="p-6 bg-[#f5f5f5] dark:bg-[#252d37] min-h-screen">
                <div className="flex space-x-4 mb-8 border-b">
                    <button className="pb-2 border-b-2 border-blue-600 text-black dark:text-white font-medium">Category List</button>
                    <button className="pb-2 text-gray-500 dark:text-gray-100 hover:text-blue-600 transition">New Category</button>
                    <button className="pb-2 text-gray-500 dark:text-gray-100 hover:text-blue-600 transition">Sub Category</button>
                </div>
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category, index) => (
                        <CategoryCard key={index} name={category.name} status={category.status} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Category;
