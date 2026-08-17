import { z } from "zod";

export const advertiserSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Enter a valid email"),
  vertical: z.enum(["Insurance", "Home Services", "Other"], {
    message: "Select a vertical",
  }),
  geography: z.string().min(2, "Target geography is required"),
  monthlyBudget: z.string().min(1, "Monthly budget is required"),
  preferredModel: z.enum(["Pay-Per-Call", "Cost-Per-Lead", "Cost-Per-Acquisition"], {
    message: "Select a preferred model",
  }),
  complianceRequirements: z.string().optional(),
  additionalNotes: z.string().optional(),
  consent: z.literal(true, {
    message: "Consent is required to submit",
  }),
});

export const supplySchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Enter a valid email"),
  domains: z.string().min(2, "Domain(s) or App ID(s) required"),
  monthlyImpressions: z.string().min(1, "Monthly impressions required"),
  geography: z.string().min(2, "Primary geography is required"),
  adFormats: z.array(z.string()).min(1, "Select at least one ad format"),
  integrationMethod: z.enum(["Prebid.js", "OpenRTB 2.x/2.6", "Ad Tags"], {
    message: "Select an integration method",
  }),
  technicalEmail: z.string().email("Enter a valid technical contact email"),
  brandSafetyCerts: z.string().optional(),
  additionalInfo: z.string().optional(),
  consent: z.literal(true, {
    message: "Consent is required to submit",
  }),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  company: z.string().min(2, "Company is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().optional(),
  interest: z.enum(["Advertiser", "Supply Partner", "General"], {
    message: "Select an interest",
  }),
  message: z.string().min(10, "Please share a bit more detail"),
  consent: z.literal(true, {
    message: "Consent is required to submit",
  }),
});

export type AdvertiserFormValues = z.infer<typeof advertiserSchema>;
export type SupplyFormValues = z.infer<typeof supplySchema>;
export type ContactFormValues = z.infer<typeof contactSchema>;
