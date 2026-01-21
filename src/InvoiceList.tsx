import React from "react";
import { invoices } from "./data.json";
import InvoiceListItem from "./InvoiceListItem";

const InvoiceList = () => {
  return (
    <ul className="flex flex-col space-y-5 mt-10">
      {invoices.map((invoice) => (
        <InvoiceListItem
          id={invoice.id}
          dueDate={invoice.paymentDue}
          name={invoice.clientName}
          total={invoice.total}
          status={invoice.status}
        />
      ))}
    </ul>
  );
};

export default InvoiceList;
