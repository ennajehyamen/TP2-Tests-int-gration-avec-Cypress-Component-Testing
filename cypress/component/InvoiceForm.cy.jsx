import React from "react";
import InvoiceForm from "../../src/components/InvoiceForm.jsx";

describe("InvoiceForm - Zod validation and UI", () => {
  it("shows errors when submitting empty form", () => {
    cy.mount(<InvoiceForm />);

    cy.findByRole("button", { name: /generate invoice/i }).click();

    // Erreur pour le nom du client
    cy.findByText(/customer name is required/i).should("exist");

    // Erreur pour le premier item (utiliser AllByText pour éviter le conflit)
    cy.findAllByText(/name is required/i).eq(1).should("exist");

  });

  it("calculates total when items are valid", () => {
    cy.mount(<InvoiceForm />);

    cy.findByLabelText(/customer name/i).type("Client Test");

    cy.findByLabelText(/item name 1/i).type("Item A");
    cy.findByLabelText(/item price 1/i).clear().type("50");
    cy.findByLabelText(/item quantity 1/i).clear().type("2");

    cy.findByTestId("invoice-total").should("contain.text", "$100.00");
  });
});
