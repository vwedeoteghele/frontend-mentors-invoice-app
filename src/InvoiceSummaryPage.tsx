import React, { useState } from "react";
import InvoiceListItem from "./InvoiceListItem";
import { HiPlusCircle } from "react-icons/hi2";
import { LuChevronDown } from "react-icons/lu";
import { LuChevronUp } from "react-icons/lu";
import InvoiceList from "./InvoiceList";
import { Link } from "react-router-dom";
import { useSideDrawerStore } from "./store/sideDrawerStore";

const InvoiceSummaryPage = () => {
  const [open, setOpen] = useState(false);
  const drawerOpen = useSideDrawerStore((state) => state.drawerOpen);
  return (
    <div className="">
      <div className="flex justify-between">
        <div>
          <h2 className="font-bold text-4xl">Invoices</h2>
          <p className="text-gray-500">There are 7 invoices</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <p
              tabIndex={0}
              onClick={() => setOpen((prev) => !prev)}
              className="flex items-center gap-0.5 px-3 py-1 rounded cursor-pointer"
            >
              <span>filter by status</span>
              {open && (
                <span className="text-purple-700">
                  <LuChevronDown />
                </span>
              )}
              {!open && (
                <span className="text-purple-900">
                  <LuChevronUp />
                </span>
              )}
            </p>
            {open && (
              <div
                className=" absolute top-full right-0 mt-2 rounded-lg p-3 shadow-md bg-white
                                scale-y-0 group-focus-within:scale-y-100
                                origin-top transition-transform duration-200"
              >
                <label className="flex items-center gap-2 cursor-pointer mb-0.5">
                  <input
                    type="checkbox"
                    className="
                                appearance-none
                                w-5 h-5
                                border-2 hover:border-purple-500
                                rounded
                                checked:bg-purple-500
                                checked:border-purple-500
                                checked:after:content-['✓']
                                checked:after:text-white
                                checked:after:block
                                checked:after:text-center
                                checked:after:leading-[1.1rem]
                            "
                  />
                  <span className="text-sm">Paid</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer mb-0.5">
                  <input
                    type="checkbox"
                    className="
                                appearance-none
                                w-5 h-5
                                border-2 hover:border-purple-500
                                rounded
                                checked:bg-purple-500
                                checked:border-purple-500
                                checked:after:content-['✓']
                                checked:after:text-white
                                checked:after:block
                                checked:after:text-center
                                checked:after:leading-[1.1rem]
                            "
                  />
                  <span className="text-sm">Pending</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="
                                appearance-none
                                w-5 h-5
                                border-2 hover:border-purple-500
                                rounded
                                checked:bg-purple-500
                                checked:border-purple-500
                                checked:after:content-['✓']
                                checked:after:text-white
                                checked:after:block
                                checked:after:text-center
                                checked:after:leading-[1.1rem]
                            "
                  />
                  <span className="text-sm">Draft</span>
                </label>
              </div>
            )}
          </div>

          <button
            onClick={drawerOpen}
            className="flex bg-purple-600 px-3 py-3 rounded-4xl text-white gap-2 cursor-pointer "
          >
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
        </div>
      </div>

      <InvoiceList />
    </div>
  );
};

export default InvoiceSummaryPage;
