import { render, screen } from "@testing-library/react";
import Home from "../pages/Home";
import { describe, expect, test } from "vitest";


describe('Home Page', () => {
  test("renders heading and description correctly", () => {
    render(<Home />);
    expect(
      screen.getByText(/search for your favourite recipes/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Start typing in the search bar above/i)
    ).toBeInTheDocument();
  });
})
