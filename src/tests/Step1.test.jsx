import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Step1 from "../steps/Step1";
import { FormProvider } from "../context/FormContext";
import { test, expect } from "vitest";

test("renders personal information", () => {
  render(
    <MemoryRouter>
      <FormProvider>
        <Step1 nextStep={() => {}} />
      </FormProvider>
    </MemoryRouter>
  );

  expect(
    screen.getByText(/Personal Information/i)
  ).toBeInTheDocument();
});