import React from "react";
import { LuDot } from "react-icons/lu";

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
  status = "paid",
}) => {
  return (
    <li className="bg-white list-none h-24 p-5 flex justify-around items-center cursor-pointer hover:border-purple-700 mt-15 rounded-lg shadow-md">
      <p className="font-semibold">
        <span className="text-gray-500">#</span>
        {id}
      </p>
      <p className="text-gray-500">{dueDate}</p>
      <p className="text-gray-500">{name}</p>
      <p className="font-semibold">${total}</p>
      <span className="flex items-center justify-center text-green-500 bg-green-100 p-3 inline-block rounded-2xl w-20">
        {status} <LuDot />
      </span>
      <span className="text-purple-600">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m8.25 4.5 7.5 7.5-7.5 7.5"
          />
        </svg>
      </span>
    </li>
  );
};

export default InvoiceListItem;
