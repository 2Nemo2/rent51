import { z } from "zod";
export const bookingSchema = z
  .object({
    vehicleId: z.string().min(1, "Jármű megadása kötelező"),
    startDate: z.string().refine((d) => !isNaN(Date.parse(d)), {
      message: "Érvénytelen kezdő dátum",
    }),
    endDate: z.string().refine((d) => !isNaN(Date.parse(d)), {
      message: "Érvénytelen záró dátum",
    }),
    customerName: z
      .string()
      .min(3, "A név legalább 3 karakter legyen")
      .max(100),
    customerEmail: z.string().email("Érvénytelen email cím"),
    customerPhone: z
      .string()
      .min(8, "Érvénytelen telefonszám")
      .max(20)
      .regex(/^[+\d\s\-()]+$/, "Érvénytelen telefonszám formátum"),
    notes: z.string().max(500).optional(),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: "A záró dátumnak a kezdő dátum után kell lennie",
    path: ["endDate"],
  });
export type BookingFormValues = z.infer<typeof bookingSchema>;
