import { render, screen } from "@testing-library/react";
import React from "react";
import App from "../App.jsx";

describe("App", () => {
  it("renders title", () => {
    render(<App />);
    expect(screen.getByText(/invoice generator/i)).toBeInTheDocument();
  });
});
