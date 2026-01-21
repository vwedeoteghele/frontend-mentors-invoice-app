import React, { useState } from "react";
import { GoDotFill } from "react-icons/go";

type InvoiceItem = {
  id: string;
  dueDate: string;
  name: string;
  total: number;
  status: string;
};

const InvoiceListItem: React.FC<InvoiceItem> = ({
  id = "RT3080",
  dueDate = "2021-08-19",
  name = "Jensen Huang",
  total = 1800.9,
  status = "Paid",
}) => {
  return (
    <li
      tabIndex={0}
      className="bg-white h-24 p-5 flex justify-between items-center cursor-pointer border border-transparent hover:border-purple-500 rounded-lg shadow-md"
    >
      <div className="flex gap-8">
        <p className="font-semibold">
          <span className="text-gray-500">#</span>
          {id}
        </p>
        <p className="text-gray-500">{dueDate}</p>
      </div>

      <p className="text-gray-500">{name}</p>
      <div className="flex gap-8 items-center justify-between">
        <p className="font-semibold">${total}</p>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center text-green-600 bg-green-200 px-4 py-2 block rounded-4xl w-21">
            {status} <GoDotFill />
          </span>
          <span className="text-purple-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4 text-purple-800"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </span>
        </div>
      </div>
    </li>
  );
};

export default InvoiceListItem;
