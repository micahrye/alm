"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { site } from "@/content/site";
import { Turnstile } from "@/components/turnstile";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const schema = z.object({
  first_name: z.string().min(1, "Please enter your first name."),
  last_name: z.string().min(1, "Please enter your last name."),
  email: z.string().min(1, "Please enter your email.").email("Please enter a valid email."),
  phone: z
    .string()
    .min(1, "Please enter your phone number.")
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  property_address: z.string().min(1, "Please enter the property address."),
  property_type: z.string().min(1),
  investment_range: z.string().optional(),
  ideal_start: z.string().optional(),
  referral_source: z.string().optional(),
  interests: z.array(z.string()).optional(),
  message: z.string().max(4000).optional(),
  company_website: z.string().optional(),
});

type Values = z.infer<typeof schema>;

const propertyTypes = ["Residential", "New construction home", "Commercial / HOA"];
const investmentRanges = [
  "$15K – $30K",
  "$30K – $50K",
  "$50K – $100K",
  "$100K – $250K",
  "$250K+",
  "Not sure yet",
];
const idealStarts = ["Within 3 months", "3–6 months", "6–12 months", "Just planning"];
const referralSources = ["Referral", "Realtor", "Instagram", "Google", "Design Center", "Other"];
const interestOptions = [
  "Full-property design-build",
  "Patios & hardscape",
  "Outdoor kitchen & fire",
  "Water features",
  "Lighting",
  "Irrigation & water mgmt",
  "Ongoing maintenance (existing clients)",
  "Design Center visit",
];

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="text-[0.72rem] tracking-normal text-[#8a2f1f]">{message}</span>;
}

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [preview, setPreview] = useState(false);
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      property_address: "",
      property_type: "Residential",
      investment_range: "",
      ideal_start: "Within 3 months",
      referral_source: "Referral",
      interests: [],
      message: "",
      company_website: "",
    },
  });

  const selected = watch("interests") ?? [];

  const toggleInterest = (value: string) => {
    const next = selected.includes(value)
      ? selected.filter((v) => v !== value)
      : [...selected, value];
    setValue("interests", next, { shouldDirty: true });
  };

  const onSubmit = async (values: Values) => {
    setStatus("sending");
    setErrorMessage("");
    try {
      const fd = new FormData();
      for (const [key, value] of Object.entries(values)) {
        if (key === "interests" || value == null) continue;
        fd.append(key, String(value));
      }
      (values.interests ?? []).forEach((v) => fd.append("interests", v));
      if (token) fd.append("cf-turnstile-response", token);

      const res = await fetch("/api/inquiry", { method: "POST", body: fd });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        preview?: boolean;
      };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "We could not send your request. Please call or email us.");
      }
      setPreview(Boolean(json.preview));
      setStatus("success");
      reset();
      setToken("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "We could not send your request. Please call or email us.",
      );
      setResetKey((k) => k + 1);
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-5 bg-cream p-8 text-ink sm:p-12">
        <span className="flex size-12 items-center justify-center rounded-full bg-ink text-cream">
          <Check className="size-6" />
        </span>
        <h2 className="font-display text-4xl leading-none">
          {preview ? "Preview only." : "Your request is in."}
        </h2>
        <p className="max-w-md text-[1.05rem] leading-relaxed text-body-dark">
          {preview
            ? "This is a deploy preview, so the request was validated but not delivered. On the live site it would go to our office."
            : "Thank you. We reply within one business day to set up a short discovery call. If your project is time-sensitive, call "}
          {!preview && (
            <a href={site.phoneHref} className="underline decoration-gold underline-offset-4">
              {site.phone}
            </a>
          )}
          {!preview && "."}
        </p>
        {!preview && (
          <p className="text-sm leading-relaxed text-body-dark">
            Prefer to send photos or plans? Email{" "}
            <a href={site.emailHref} className="underline decoration-gold underline-offset-4">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn(
        "grid grid-cols-1 gap-x-6 gap-y-5 bg-cream p-6 text-ink sm:grid-cols-2 sm:p-10",
        compact && "sm:p-8",
      )}
    >
      <p className="font-display text-3xl leading-none sm:col-span-2">
        Request a consultation
      </p>
      <p className="text-sm leading-relaxed text-body-dark sm:col-span-2">
        Tell us about the property and what you want to build. We reply within one business day.
      </p>

      <div className="flex flex-col gap-2">
        <Label htmlFor="first_name">First name</Label>
        <Input id="first_name" autoComplete="given-name" {...register("first_name")} aria-invalid={!!errors.first_name} />
        <FieldError message={errors.first_name?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="last_name">Last name</Label>
        <Input id="last_name" autoComplete="family-name" {...register("last_name")} aria-invalid={!!errors.last_name} />
        <FieldError message={errors.last_name?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" {...register("email")} aria-invalid={!!errors.email} />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" type="tel" autoComplete="tel" {...register("phone")} aria-invalid={!!errors.phone} />
        <FieldError message={errors.phone?.message} />
      </div>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="property_address">Property address</Label>
        <Input
          id="property_address"
          autoComplete="street-address"
          {...register("property_address")}
          aria-invalid={!!errors.property_address}
        />
        <FieldError message={errors.property_address?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="property_type">Property type</Label>
        <Controller
          control={control}
          name="property_type"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="property_type" aria-label="Property type">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="investment_range">Investment range</Label>
        <Controller
          control={control}
          name="investment_range"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="investment_range" aria-label="Investment range">
                <SelectValue placeholder="Select a range" />
              </SelectTrigger>
              <SelectContent>
                {investmentRanges.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="ideal_start">Ideal start</Label>
        <Controller
          control={control}
          name="ideal_start"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="ideal_start" aria-label="Ideal start">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {idealStarts.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="referral_source">How did you hear about us?</Label>
        <Controller
          control={control}
          name="referral_source"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="referral_source" aria-label="How did you hear about us">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {referralSources.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <fieldset className="flex flex-col gap-3 sm:col-span-2">
        <legend className="mb-2 text-xs font-medium tracking-[0.2em] uppercase">
          I&apos;m interested in
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {interestOptions.map((option) => (
            <label
              key={option}
              className="flex min-h-9 cursor-pointer items-center gap-3 text-[0.95rem] leading-snug"
            >
              <Checkbox
                checked={selected.includes(option)}
                onCheckedChange={() => toggleInterest(option)}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor="message">Tell us about your vision</Label>
        <Textarea id="message" rows={4} {...register("message")} />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company_website")}
        />
      </div>

      <div className="sm:col-span-2">
        <Turnstile key={resetKey} siteKey={siteKey} onToken={setToken} />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm leading-relaxed text-[#8a2f1f] sm:col-span-2">
          {errorMessage}
        </p>
      )}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-dark w-full disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Request a consultation
              <ArrowRight className="size-4" />
            </>
          )}
        </button>
        <p className="mt-4 text-[0.72rem] leading-relaxed text-body-dark">
          By submitting, you agree that we may contact you about your project. We never sell your
          information. See our{" "}
          <a href="/privacy/" className="underline decoration-gold underline-offset-4">
            privacy notice
          </a>
          .
        </p>
      </div>
    </form>
  );
}
