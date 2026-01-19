import React from "react";
import InvoiceListItem from "./InvoiceListItem";
import { HiPlusCircle } from "react-icons/hi2";

const InvoiceSummaryPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-5">
      <div className="flex justify-between">
        <div>
          <h2 className="font-bold text-4xl">Invoices</h2>
          <p className="text-gray-500">There are 7 invoices</p>
        </div>
        <div className="flex items-center gap-3">
          {/* <select name="" id="">
            <option value="default">Select by filter</option>
            <option value="pending">Pending</option>
            <option value="draft">Draft</option>
            <option value="paid">Paid</option>
          </select> */}

          <a href="#">
            <button className="flex">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
              </span>
              <span>New Invoice</span>
            </button>
          </a>
        </div>
      </div>
      <ul>
        <InvoiceListItem />
      </ul>
    </div>
  );
};

export default InvoiceSummaryPage;
