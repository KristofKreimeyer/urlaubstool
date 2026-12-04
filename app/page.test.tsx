import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Startseite", () => {
  it("zeigt den Namen der Anwendung", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Urlaubstool" }),
    ).toBeInTheDocument();
  });
});
