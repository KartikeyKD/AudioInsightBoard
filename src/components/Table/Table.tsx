import React from "react";
// import { useState } from "react";
import { TableData } from "../../context/types";




const CategoryTable = ({ tableData } : {tableData: TableData}) => {
  // const [expandedRow, setExpandedRow] = useState(null);

  //@ts-ignore
  // const toggleRow = (rowId) => {
  //   setExpandedRow(expandedRow === rowId ? null : rowId);
  // };

  return (
    <div className="w-full max-h-64">
      <div className="min-w-full border divide-y divide-gray-200">
        <div className="bg-[#373737] text-white flex">
          <div className="py-2 flex-1 text-xs font-semibold uppercase tracking-wider text-center border-r border-white">
            {tableData.headersName[0]}
          </div>
          <div className="py-2 flex-1 text-xs font-semibold uppercase tracking-wider text-center">
          {tableData.headersName[1]}
          </div>
        </div>
        <div className="bg-white divide-y divide-gray-200 max-h-[150px] overflow-auto">
          {tableData.categories.length > 0 && tableData.categories.map((row: {id: number, name: string, description: string}) => (
            <React.Fragment key={row.id}>
              <div className={`flex hover:bg-gray-50`}>
                <div className="p-2 whitespace-nowrap cursor-pointer flex-1 border-r">
                {/* onClick={() => toggleRow(row.id)} */}
                  <div className="flex items-center" >
                    {
                      tableData.isNested && (
                        <svg className="w-2 h-2 mr-2 rotate-90" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5 5 1 1 5"></path>
                      </svg>
                      )
                    }
                   
                    <div className="truncate">{row.name}</div>
                  </div>

                </div>
                <div className="p-2 whitespace-nowrap cursor-pointer text-[#969696] truncate flex-1" title={row.description}>
                  {row.description}
                </div>
              </div>
              {/* {tableData.isNested && expandedRow === row.id && (
                <div className="bg-gray-200">
                  <div className="px-6 py-4 whitespace-nowrap">
                    <div className="flex justify-between items-center">
                      <div className="text-sm font-medium text-gray-900 max-w-fit">{row.subcategory.title}</div>
                    
                    </div>
                    <ul className="list-disc overflow-scroll max-h-20">
                      {row.subcategory.values.map((val: string) => <li className="mt-2 text-sm text-gray-500">{val}</li>)}
                    </ul>
                  </div>
                </div>
              )} */}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoryTable;
