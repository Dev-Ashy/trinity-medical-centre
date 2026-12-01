import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BookAppointmentPage } from "@/components/site/book-appointment-page";

describe("appointment request", () => {
  it("prepares a WhatsApp draft without claiming it was sent", () => {
    render(<BookAppointmentPage />);

    fireEvent.change(screen.getByLabelText("Full Name"), { target: { value: "A Patient" } });
    fireEvent.change(screen.getByLabelText("Phone / WhatsApp"), {
      target: { value: "08012345678" },
    });
    fireEvent.change(screen.getByLabelText("Preferred Service"), {
      target: { value: "General Outpatient & Family Medicine" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continue to WhatsApp" }));

    const whatsappLink = screen.getByRole("link", { name: "Open WhatsApp" });
    const href = whatsappLink.getAttribute("href");

    expect(href).toContain("https://wa.me/2348186124468?text=");
    expect(decodeURIComponent(href ?? "")).toContain("Name: A Patient");
    expect(decodeURIComponent(href ?? "")).toContain(
      "Preferred service: General Outpatient & Family Medicine",
    );
    expect(screen.getByText(/It has not been sent yet/)).toBeInTheDocument();
    expect(screen.queryByText("Request Received")).not.toBeInTheDocument();
  });
});
