import React from "react";
import InvoiceModal from "../../src/components/InvoiceModal";

describe("InvoiceModal - async with mocked network", () => {

  it("loads remote invoice successfully", () => {
    // Mock SUCCESS response for /api/invoice.json
    cy.intercept("GET", "/api/invoice.json", { fixture: "invoice.json" }).as("remote");

    cy.mount(
      <InvoiceModal
        invoice={{
          customer: "Local Client",
          items: [{ name: "Local item", price: 10, quantity: 1 }],
        }}
        onClose={() => {}}
      />
    );

    // LOADING displayed at first
    cy.findByTestId("remote-loading").should("exist");

    // Wait for mocked response
    cy.wait("@remote");

    // SUCCESS — check remote invoice data
    cy.contains(/remote client/i).should("exist");
    cy.contains(/\$60\.00/).should("exist");
  });

  it("shows error message when server fails", () => {
    // Simulate NETWORK ERROR
    cy.intercept("GET", "/api/invoice.json", { forceNetworkError: true }).as("remoteFail");

    cy.mount(
      <InvoiceModal
        invoice={{
          customer: "Local Client",
          items: [{ name: "Local item", price: 10, quantity: 1 }],
        }}
        onClose={() => {}}
      />
    );

    // Wait for failed request
    cy.wait("@remoteFail");

    // ERROR message
    cy.contains(/failed to load invoice from server/i).should("exist");
  });

});
