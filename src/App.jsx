import React, { useState } from "react";
import InvoiceForm from "./components/InvoiceForm.jsx";
import InvoiceModal from "./components/InvoiceModal.jsx";

export default function App() {
  const [items, setItems] = useState([]);
  const [customer, setCustomer] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmitInvoice = ({ items, customer }) => {
    setItems(items);
    setCustomer(customer);
    setShowModal(true);
  };

  return (
    <div className="app-container">
      <div className="container bg-white shadow-sm rounded p-4">
        <h1 className="mb-4">Invoice Generator</h1>
        <InvoiceForm onSubmitInvoice={handleSubmitInvoice} />
        <InvoiceModal
          show={showModal}
          onClose={() => setShowModal(false)}
          items={items}
          customer={customer}
        />
      </div>
    </div>
  );
}
