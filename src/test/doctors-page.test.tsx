import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { DoctorsPage } from "@/components/site/doctors-page";

describe("doctors page", () => {
  it("explains that verified team profiles are not available yet and offers direct contact", () => {
    render(<DoctorsPage />);

    expect(
      screen.getByRole("heading", { name: "The people who care for you" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /staff names, roles, and qualifications will be published here once confirmed/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Call the clinic" })).toHaveAttribute(
      "href",
      "tel:09169067009",
    );
    expect(screen.getByRole("link", { name: "Ask on WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/2348186124468",
    );
  });
});
