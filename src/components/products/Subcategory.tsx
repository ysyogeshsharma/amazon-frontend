import React from 'react';
import PageBreadcrumb from "../common/PageBreadcrumb";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

type CategoryCardProps = {
    title: string;
    status: string;
};

interface shoSubCategory {
    showsubcategoryActive: () => void
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, status }) => {
    return (
        <div className="border rounded-lg shadow-md p-4 w-full bg-white dark:bg-[#2b3541] flex flex-col gap-2 min-h-[180px]">
            <p className="text-gray-800 dark:text-gray-100">
                Category: <span className="font-bold truncate block">{title}</span>
            </p>
            <p className="text-gray-600 dark:text-gray-100">Status: {status}</p>
            <div className="flex items-center gap-3 mt-auto">
                <button className="text-black hover:text-gray-600 dark:text-gray-100 text-xl">
                    <EditIcon />
                </button>
                <button className="text-blue-500 hover:text-blue-700">
                    <DeleteIcon />
                </button>
                <button className="bg-gray-300 dark:bg-gray-700 px-4 py-1 rounded-full text-sm font-semibold hover:bg-gray-400">
                    Attributes
                </button>
            </div>
        </div>
    );
};

const Subcategory = ({ showsubcategoryActive }: shoSubCategory) => {
    void showsubcategoryActive;
    const categories = [
        'Watches',
        'Sarees',
        'Gloves',
        'Socks',
        'Stockings',
        'Laces',
        'Lingerie Sets & Accessories',
        'Bath Robes',
        'Towels',
    ];

    return (
        <>
            <PageBreadcrumb pageTitle="Manage Categories" />
            <div className="p-6 bg-[#f5f5f5] dark:bg-[#404d5e] min-h-screen">
                {/* <h2 className="text-2xl font-bold mb-6">Sub Categories of Fashion</h2> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 dark:bg-[#404d5e]">
                    {categories.map((category) => (
                        <CategoryCard key={category} title={category} status="Active" />
                    ))}
                </div>
            </div>
        </>

    );
};

export default Subcategory;
