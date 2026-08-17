"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormValues } from "@/lib/validations";
import { submitLead } from "@/lib/submit-lead";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";

const fieldClass =
  "w-full rounded-xl border border-lx-navy-700/15 bg-white px-4 py-3 text-sm text-lx-navy-900 outline-none transition focus:border-lx-cyan-500 focus:ring-2 focus:ring-lx-cyan/30";
const labelClass = "mb-1.5 block text-sm font-medium text-lx-navy-900";
const errorClass = "mt-1 text-xs text-lx-danger";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    try {
      await submitLead({ type: "contact", ...data });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-lx-success/30 bg-white p-8 text-center shadow-sm">
        <SuccessCheck />
        <h3 className="mt-4 font-display text-xl font-semibold text-lx-navy-900">Message sent</h3>
        <p className="mt-2 text-sm text-lx-slate-500">
          Thanks for reaching out. We typically respond within one business day.
        </p>
        <Button type="button" className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-lx-navy-700/10 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="ct-name">
            Name
          </label>
          <input id="ct-name" className={fieldClass} {...register("name")} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-company">
            Company
          </label>
          <input id="ct-company" className={fieldClass} {...register("company")} />
          {errors.company && <p className={errorClass}>{errors.company.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="ct-email">
            Email
          </label>
          <input id="ct-email" type="email" className={fieldClass} {...register("email")} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-phone">
            Phone
          </label>
          <input id="ct-phone" type="tel" className={fieldClass} {...register("phone")} />
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="ct-interest">
          I&apos;m interested in…
        </label>
        <select id="ct-interest" className={fieldClass} {...register("interest")} defaultValue="">
          <option value="" disabled>
            Select an option
          </option>
          <option value="Advertiser">Advertiser</option>
          <option value="Supply Partner">Supply Partner</option>
          <option value="General">General</option>
        </select>
        {errors.interest && <p className={errorClass}>{errors.interest.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="ct-message">
          Message
        </label>
        <textarea id="ct-message" rows={5} className={fieldClass} {...register("message")} />
        {errors.message && <p className={errorClass}>{errors.message.message}</p>}
      </div>
      <label className="flex items-start gap-3 text-sm text-lx-slate-500">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-lx-navy-700/30 text-lx-cyan-500 focus:ring-lx-cyan"
          {...register("consent")}
        />
        <span>
          I consent to LeadAxis Media contacting me about this inquiry. I may withdraw consent by
          emailing info@axisleadmedia.com.
        </span>
      </label>
      {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
      {status === "error" && (
        <p className={errorClass}>Something went wrong. Please try again.</p>
      )}
      <Button type="submit" size="lg" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
