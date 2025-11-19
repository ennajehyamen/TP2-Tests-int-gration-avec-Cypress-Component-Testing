import React, { useState } from "react";
import InvoiceItem from "./InvoiceItem.jsx";
import { itemSchema } from "../validation/itemSchema.js";

const emptyItem = { name: "", price: "", quantity: "" };

export default function InvoiceForm({ onSubmitInvoice }) {
  const [customer, setCustomer] = useState("");
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [errors, setErrors] = useState({ customer: "", items: [] });

  const handleItemChange = (index, newItem) => {
    const newItems = [...items];
    newItems[index] = newItem;
    setItems(newItems);
  };

  const handleAddItem = () => {
    setItems((prev) => [...prev, { ...emptyItem }]);
  };

  const handleRemoveItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const itemErrors = [];
    let hasError = false;

    items.forEach((item, index) => {
      const result = itemSchema.safeParse({
        name: item.name,
        price: item.price,
        quantity: item.quantity
      });

      if (!result.success) {
        hasError = true;
        const formatted = result.error.format();
        itemErrors[index] = {
          name: formatted.name?._errors?.[0] ?? "",
          price: formatted.price?._errors?.[0] ?? "",
          quantity: formatted.quantity?._errors?.[0] ?? ""
        };
      } else {
        itemErrors[index] = { name: "", price: "", quantity: "" };
      }
    });

    const newErrors = {
      customer: customer.trim() ? "" : "Customer name is required",
      items: itemErrors
    };

    if (!customer.trim()) {
      hasError = true;
    }

    setErrors(newErrors);
    return !hasError;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitInvoice?.({ items, customer });
  };

  const total = items.reduce((sum, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;
    return sum + price * qty;
  }, 0);

  return (
    <form onSubmit={handleSubmit} aria-label="invoice form">
      <div className="mb-3">
        <label className="form-label" htmlFor="customer-name">
          Customer name
        </label>
        <input
          id="customer-name"
          className="form-control"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
        />
        {errors.customer && (
          <div className="text-danger small" role="alert">
            {errors.customer}
          </div>
        )}
      </div>

      <table className="table align-middle">
        <thead>
          <tr>
            <th>Item</th>
            <th>Price</th>
            <th>Quantity</th>
            <th className="text-end">Subtotal</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <React.Fragment key={index}>
              <InvoiceItem
                item={item}
                index={index}
                onChange={handleItemChange}
                onRemove={handleRemoveItem}
              />
              <tr>
                <td colSpan={5}>
                  <div className="row">
                    <div className="col">
                      {errors.items[index]?.name && (
                        <div className="text-danger small" role="alert">
                          {errors.items[index].name}
                        </div>
                      )}
                    </div>
                    <div className="col">
                      {errors.items[index]?.price && (
                        <div className="text-danger small" role="alert">
                          {errors.items[index].price}
                        </div>
                      )}
                    </div>
                    <div className="col">
                      {errors.items[index]?.quantity && (
                        <div className="text-danger small" role="alert">
                          {errors.items[index].quantity}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            </React.Fragment>
          ))}
        </tbody>
      </table>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={handleAddItem}
        >
          Add item
        </button>
        <div className="fw-bold">
          Total: <span data-testid="invoice-total">${total.toFixed(2)}</span>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Generate invoice
      </button>
    </form>
  );
}
