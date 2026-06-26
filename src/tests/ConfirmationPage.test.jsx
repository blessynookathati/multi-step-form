import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ConfirmationPage from "../pages/ConfirmationPage";
import { FormProvider } from "../context/FormContext";
import { test, expect } from "vitest";

test("renders confirmation", () => {
  render(
    <MemoryRouter>
      <FormProvider>
        <ConfirmationPage />
      </FormProvider>
    </MemoryRouter>
  );

  expect(
    screen.getByText(/Form Submitted Successfully/i)
  ).toBeInTheDocument();
});