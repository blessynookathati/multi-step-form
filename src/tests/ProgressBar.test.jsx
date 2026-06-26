import { render, screen } from "@testing-library/react";
import ProgressBar from "../components/ProgressBar";
import { test, expect } from "vitest";

test("renders progress text", () => {
  render(<ProgressBar step={2} />);

  expect(
    screen.getByText(/Step 2 of 3/i)
  ).toBeInTheDocument();
});