import React, { useState } from "react";
import InvoiceItem from "../../src/components/InvoiceItem.jsx";

function Wrapper() {
  const [item, setItem] = useState({ name: "Item A", price: 10, quantity: 1 });

  return (
    <table>
      <tbody>
        <InvoiceItem
          item={item}
          index={0}
          onChange={(i, updated) => setItem(updated)}
          onRemove={() => {}}
        />
      </tbody>
    </table>
  );
}

describe("InvoiceItem - interactions", () => {
  it("updates subtotal when price and quantity change", () => {
    cy.mount(<Wrapper />);

    cy.findByLabelText(/item price 1/i).clear().type("20");
    cy.findByLabelText(/item quantity 1/i).clear().type("3");

    cy.contains("$60.00").should("exist");
  });
});
