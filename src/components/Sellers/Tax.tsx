// "use client";
// import React from "react";

// interface sectioncategoryprops{
//   showTaxlist:()=> void;
// }
// const Tax = ({ showTaxlist }: sectioncategoryprops) => {
// void showTaxlist;
//   return (
//     <div>
//         <h2>Tax page list</h2>
//     </div>
//   );
// };


// export default Tax;


'use client';
import React from 'react';
import PageBreadcrumb from '../common/PageBreadcrumb';

interface TaxItem {
  name: string;
  percentage: number;
}

interface sectioncategoryprops{
   showTaxlist:()=> void;
 }

const taxList: TaxItem[] = [
  { name: 'GST', percentage: 18 },
  { name: 'Service Tax', percentage: 15 },
  { name: 'Sales Tax', percentage: 10 },
  { name: 'VAT', percentage: 12 },
  { name: 'Luxury Tax', percentage: 28 },
];

const Tax = ({ showTaxlist }: sectioncategoryprops) => {
  void showTaxlist;
  return (
    <div className="">
       <PageBreadcrumb pageTitle="Tax List"/>

      <div className="overflow-x-auto rounded border border-gray-200 dark:border-gray-500 dark:bg-gray-700">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white uppercase">
            <tr>
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Tax Name</th>
              <th className="px-6 py-3">Percentage (%)</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-700 divide-y">
            {taxList.map((tax, index) => (
              <tr key={index} className="hover:bg-gray-50 hover:dark:bg-gray-800">
                <td className="px-6 py-4">{index + 1}</td>
                <td className="px-6 py-4 font-medium">{tax.name}</td>
                <td className="px-6 py-4">{tax.percentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tax;
