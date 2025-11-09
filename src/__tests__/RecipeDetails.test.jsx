import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import RecipeDetails from "../pages/RecipeDetails";
import { beforeEach } from "vitest";
import axios from "axios";
import { vi } from "vitest";

vi.mock('axios');



describe("Recipedetails Page", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders recipe details correctly", async () => {
    axios.get.mockResolvedValueOnce({
      data:{
        id: '1',
        name: 'Pasta',
        cuisine: 'Italian',
        image: 'pasta.jpg'
      }
    });

    render(
      <MemoryRouter initialEntries={["/recipe/1"]}>
      <Routes>
        <Route path="/recipe/:id" element={<RecipeDetails />} />
      </Routes>
    </MemoryRouter>
  );
  
  //wait for mock data to load
  await waitFor(() => expect(screen.getByText(/pasta/i)).toBeInTheDocument());
  expect(screen.getByText(/italian/i)).toBeInTheDocument();
  expect(screen.getByRole('img')).toHaveAttribute('src','pasta.jpg');
});
})
