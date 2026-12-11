"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, SendHorizonal } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitToFormspree } from "@/lib/formspree";

const inquirySchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  email: z.string().email("Please enter a valid email address."),
  serviceType: z.enum([
    "Hajj",
    "Umrah",
    "Tour",
    "Training",
    "Ticketing",
    "Visa",
  ]),
  days: z.string().optional(),
  departureCity: z.string().optional(),
  message: z.string().min(10, "Please share a few details about your inquiry."),
});

type InquiryValues = z.infer<typeof inquirySchema>;

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      serviceType: "Umrah",
    },
  });

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (service === "Ticketing" || service === "Visa")
      setValue("serviceType", service);
  }, [setValue]);

  const onSubmit = async (values: InquiryValues) => {
    setStatus("idle");

    const response = await submitToFormspree({
      formType: "general-inquiry",
      name: values.name,
      phone: values.phone,
      email: values.email,
      serviceType: values.serviceType,
      days: values.days || "",
      departureCity: values.departureCity || "",
      message: values.message,
    });

    if (!response.ok) {
      setStatus("error");
      return;
    }

    setStatus("success");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mesh-panel gold-ring rounded-[2rem] p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Input
            aria-label="Your full name"
            autoComplete="name"
            placeholder="Your full name"
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <Input
            aria-label="Phone number"
            type="tel"
            autoComplete="tel"
            placeholder="Phone number"
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
          ) : null}
        </div>
        <div>
          <Input
            aria-label="Email address"
            autoComplete="email"
            type="email"
            placeholder="Email address"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <Select aria-label="Service type" {...register("serviceType")}>
            <option value="Hajj">Hajj</option>
            <option value="Umrah">Umrah</option>
            <option value="Tour">Tour</option>
            <option value="Training">Training</option>
            <option value="Ticketing">Airline Ticketing</option>
            <option value="Visa">Worldwide Visa Services</option>
          </Select>
          {errors.serviceType ? (
            <p className="mt-2 text-sm text-red-600">
              {errors.serviceType.message}
            </p>
          ) : null}
        </div>
        <div>
          <Input
            aria-label="Number of days"
            type="number"
            min={1}
            placeholder="Number of days"
            {...register("days")}
          />
        </div>
        <div>
          <Input
            aria-label="Departure city"
            placeholder="Departure city"
            {...register("departureCity")}
          />
        </div>
      </div>
      <div className="mt-5">
        <Textarea
          aria-label="Your travel plans"
          placeholder="Tell us what you are planning and how we can help."
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-red-600">{errors.message.message}</p>
        ) : null}
      </div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <SendHorizonal className="mr-2 h-4 w-4" />
          )}
          Send Inquiry
        </Button>
        {status === "success" ? (
          <p className="text-sm text-primary">
            Your inquiry has been sent successfully.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-red-600">
            Something went wrong. Please try again.
          </p>
        ) : null}
      </div>
    </form>
  );
}
