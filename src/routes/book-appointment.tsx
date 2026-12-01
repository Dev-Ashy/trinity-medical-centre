import { createFileRoute } from "@tanstack/react-router";
import { BookAppointmentPage } from "@/components/site/book-appointment-page";

export const Route = createFileRoute("/book-appointment")({
  head: () => ({
    meta: [
      { title: "Book an Appointment | Trinity Medical Centre" },
      {
        name: "description",
        content:
          "Request an appointment at Trinity Medical Centre. Online requests are not confirmed until clinic responds.",
      },
    ],
  }),
  component: BookAppointmentPage,
});
