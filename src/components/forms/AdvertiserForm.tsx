"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { advertiserSchema, type AdvertiserFormValues } from "@/lib/validations";
import { submitLead } from "@/lib/submit-lead";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";

const fieldClass =
  "w-full rounded-xl border border-lx-navy-700/15 bg-white px-4 py-3 text-sm text-lx-navy-900 outline-none transition focus:border-lx-cyan-500 focus:ring-2 focus:ring-lx-cyan/30";
const labelClass = "mb-1.5 block text-sm font-medium text-lx-navy-900";
const errorClass = "mt-1 text-xs text-lx-danger";

export function AdvertiserForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<AdvertiserFormValues>({
    resolver: zodResolver(advertiserSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: AdvertiserFormValues) => {
    setStatus("loading");
    try {
      await submitLead({ type: "advertiser", ...data });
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
        <h3 className="mt-4 font-display text-xl font-semibold text-lx-navy-900">
          Campaign request received
        </h3>
        <p className="mt-2 text-sm text-lx-slate-500">
          Our team will follow up shortly. You can also email info@axisleadmedia.com anytime.
        </p>
        <Button type="button" className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          Submit another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-lx-navy-700/10 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="adv-company">
            Company Name
          </label>
          <input id="adv-company" className={fieldClass} {...register("companyName")} />
          {errors.companyName && <p className={errorClass}>{errors.companyName.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="adv-contact">
            Contact Name
          </label>
          <input id="adv-contact" className={fieldClass} {...register("contactName")} />
          {errors.contactName && <p className={errorClass}>{errors.contactName.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="adv-email">
            Email
          </label>
          <input id="adv-email" type="email" className={fieldClass} {...register("email")} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="adv-vertical">
            Vertical
          </label>
          <select id="adv-vertical" className={fieldClass} {...register("vertical")} defaultValue="">
            <option value="" disabled>
              Select vertical
            </option>
            <option value="Insurance">Insurance</option>
            <option value="Home Services">Home Services</option>
            <option value="Other">Other</option>
          </select>
          {errors.vertical && <p className={errorClass}>{errors.vertical.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="adv-geo">
            Target Geography
          </label>
          <input
            id="adv-geo"
            className={fieldClass}
            placeholder="e.g. US National / Southeast"
            {...register("geography")}
          />
          {errors.geography && <p className={errorClass}>{errors.geography.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="adv-budget">
            Monthly Budget
          </label>
          <input
            id="adv-budget"
            className={fieldClass}
            placeholder="e.g. $25,000"
            {...register("monthlyBudget")}
          />
          {errors.monthlyBudget && <p className={errorClass}>{errors.monthlyBudget.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="adv-model">
          Preferred Model
        </label>
        <select id="adv-model" className={fieldClass} {...register("preferredModel")} defaultValue="">
          <option value="" disabled>
            Select model
          </option>
          <option value="Pay-Per-Call">Pay-Per-Call</option>
          <option value="Cost-Per-Lead">Cost-Per-Lead</option>
          <option value="Cost-Per-Acquisition">Cost-Per-Acquisition</option>
        </select>
        {errors.preferredModel && <p className={errorClass}>{errors.preferredModel.message}</p>}
      </div>
      <div>
        <label className={labelClass} htmlFor="adv-compliance">
          Compliance Requirements
        </label>
        <textarea id="adv-compliance" rows={3} className={fieldClass} {...register("complianceRequirements")} />
      </div>
      <div>
        <label className={labelClass} htmlFor="adv-notes">
          Additional Notes
        </label>
        <textarea id="adv-notes" rows={3} className={fieldClass} {...register("additionalNotes")} />
      </div>
      <label className="flex items-start gap-3 text-sm text-lx-slate-500">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-lx-navy-700/30 text-lx-cyan-500 focus:ring-lx-cyan"
          {...register("consent")}
        />
        <span>
          I agree that LeadAxis Media may contact me about this campaign request using the details
          provided. Consent can be withdrawn anytime by emailing info@axisleadmedia.com.
        </span>
      </label>
      {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
      {status === "error" && (
        <p className={errorClass}>
          Something went wrong. Please try again or email info@axisleadmedia.com.
        </p>
      )}
      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Sending…" : "Start a Campaign"}
      </Button>
    </form>
  );
}
