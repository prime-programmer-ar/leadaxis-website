"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { supplySchema, type SupplyFormValues } from "@/lib/validations";
import { submitLead } from "@/lib/submit-lead";
import { Button } from "@/components/ui/Button";
import { SuccessCheck } from "@/components/ui/SuccessCheck";

const fieldClass =
  "w-full rounded-xl border border-lx-navy-700/15 bg-white px-4 py-3 text-sm text-lx-navy-900 outline-none transition focus:border-lx-cyan-500 focus:ring-2 focus:ring-lx-cyan/30";
const labelClass = "mb-1.5 block text-sm font-medium text-lx-navy-900";
const errorClass = "mt-1 text-xs text-lx-danger";

const AD_FORMATS = ["Display", "Native", "Video", "In-App", "CTV"] as const;

export function SupplyForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<SupplyFormValues>({
    resolver: zodResolver(supplySchema),
    mode: "onChange",
    defaultValues: { adFormats: [] },
  });

  const onSubmit = async (data: SupplyFormValues) => {
    setStatus("loading");
    try {
      await submitLead({ type: "supply", ...data });
      setStatus("success");
      reset({ adFormats: [] });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-lx-success/30 bg-white p-8 text-center shadow-sm">
        <SuccessCheck />
        <h3 className="mt-4 font-display text-xl font-semibold text-lx-navy-900">
          Supply application received
        </h3>
        <p className="mt-2 text-sm text-lx-slate-500">
          Our RTB partnerships team will review your inventory profile and follow up.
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
          <label className={labelClass} htmlFor="sup-business">
            Business Name
          </label>
          <input id="sup-business" className={fieldClass} {...register("businessName")} />
          {errors.businessName && <p className={errorClass}>{errors.businessName.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="sup-contact">
            Contact Name
          </label>
          <input id="sup-contact" className={fieldClass} {...register("contactName")} />
          {errors.contactName && <p className={errorClass}>{errors.contactName.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="sup-email">
            Email
          </label>
          <input id="sup-email" type="email" className={fieldClass} {...register("email")} />
          {errors.email && <p className={errorClass}>{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="sup-tech">
            Technical Contact Email
          </label>
          <input id="sup-tech" type="email" className={fieldClass} {...register("technicalEmail")} />
          {errors.technicalEmail && <p className={errorClass}>{errors.technicalEmail.message}</p>}
        </div>
      </div>
      <div>
        <label className={labelClass} htmlFor="sup-domains">
          Domain(s) / App ID(s)
        </label>
        <input id="sup-domains" className={fieldClass} {...register("domains")} />
        {errors.domains && <p className={errorClass}>{errors.domains.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="sup-imps">
            Monthly Impressions
          </label>
          <input id="sup-imps" className={fieldClass} {...register("monthlyImpressions")} />
          {errors.monthlyImpressions && (
            <p className={errorClass}>{errors.monthlyImpressions.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass} htmlFor="sup-geo">
            Primary Geography
          </label>
          <input id="sup-geo" className={fieldClass} {...register("geography")} />
          {errors.geography && <p className={errorClass}>{errors.geography.message}</p>}
        </div>
      </div>
      <fieldset>
        <legend className={labelClass}>Ad Formats</legend>
        <div className="flex flex-wrap gap-3">
          {AD_FORMATS.map((fmt) => (
            <label
              key={fmt}
              className="inline-flex items-center gap-2 rounded-full border border-lx-navy-700/15 bg-lx-fog px-3 py-2 text-sm"
            >
              <input
                type="checkbox"
                value={fmt}
                className="h-4 w-4 rounded border-lx-navy-700/30 text-lx-cyan-500 focus:ring-lx-cyan"
                {...register("adFormats")}
              />
              {fmt}
            </label>
          ))}
        </div>
        {errors.adFormats && <p className={errorClass}>{errors.adFormats.message}</p>}
      </fieldset>
      <div>
        <label className={labelClass} htmlFor="sup-integration">
          Preferred Integration Method
        </label>
        <select
          id="sup-integration"
          className={fieldClass}
          {...register("integrationMethod")}
          defaultValue=""
        >
          <option value="" disabled>
            Select method
          </option>
          <option value="Prebid.js">Prebid.js</option>
          <option value="OpenRTB 2.x/2.6">OpenRTB 2.x/2.6</option>
          <option value="Ad Tags">Ad Tags</option>
        </select>
        {errors.integrationMethod && (
          <p className={errorClass}>{errors.integrationMethod.message}</p>
        )}
      </div>
      <div>
        <label className={labelClass} htmlFor="sup-certs">
          Brand Safety Certifications
        </label>
        <input id="sup-certs" className={fieldClass} {...register("brandSafetyCerts")} />
      </div>
      <div>
        <label className={labelClass} htmlFor="sup-info">
          Additional Information
        </label>
        <textarea id="sup-info" rows={3} className={fieldClass} {...register("additionalInfo")} />
      </div>
      <label className="flex items-start gap-3 text-sm text-lx-slate-500">
        <input
          type="checkbox"
          className="mt-1 h-4 w-4 rounded border-lx-navy-700/30 text-lx-cyan-500 focus:ring-lx-cyan"
          {...register("consent")}
        />
        <span>
          I agree that LeadAxis Media may contact me regarding this RTB supply application. I can
          withdraw consent by emailing info@axisleadmedia.com.
        </span>
      </label>
      {errors.consent && <p className={errorClass}>{errors.consent.message}</p>}
      {status === "error" && (
        <p className={errorClass}>
          Something went wrong. Please try again or email info@axisleadmedia.com.
        </p>
      )}
      <Button type="submit" size="lg" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Sending…" : "Apply as RTB Supply"}
      </Button>
    </form>
  );
}
