import React from "react";

export default function InvoiceItem({ item, index, onChange, onRemove }) {
  const handleChange = (field, value) => {
    onChange(index, { ...item, [field]: value });
  };

  const subtotal =
    (Number(item.price) || 0) * (Number(item.quantity) || 0);

  return (
    <tr>
      <td>
        <input
          aria-label={`Item name ${index + 1}`}
          className="form-control"
          value={item.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
      </td>
      <td>
        <input
          aria-label={`Item price ${index + 1}`}
          type="number"
          className="form-control"
          value={item.price}
          onChange={(e) => handleChange("price", e.target.value)}
        />
      </td>
      <td>
        <input
          aria-label={`Item quantity ${index + 1}`}
          type="number"
          className="form-control"
          value={item.quantity}
          onChange={(e) => handleChange("quantity", e.target.value)}
        />
      </td>
      <td className="text-end">${subtotal.toFixed(2)}</td>
      <td>
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() => onRemove(index)}
        >
          Remove
        </button>
      </td>
    </tr>
  );
}
