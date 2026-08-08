"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { COMPANY } from "@/config/company";
import { serviceGroups } from "@/data/services";
import PhoneActions from "@/components/ui/PhoneActions";
import { MailIcon, PinIcon, ClockIcon, CheckIcon, DoubleRule } from "@/components/ui/Icons";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  service: z.string().min(1, "Please select a service"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  function onSubmit(data: FormData) {
    const subject = encodeURIComponent(`Service enquiry: ${data.service}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "N/A"}\nService: ${data.service}\n\nMessage:\n${data.message || "N/A"}`
    );
    window.location.assign(`mailto:${COMPANY.email}?subject=${subject}&body=${body}`);
    setSubmitted(true);
  }

  return (
    <section className="sect tinted">
      <div className="wrap contact-grid">
        {/* Details */}
        <div>
          <span className="s-eyebrow">Get in touch</span>
          <h2 className="s-title">Two live numbers, one hour</h2>
          <DoubleRule />
          <p className="s-sub">
            WhatsApp is the fastest way to reach us — send a photo of the job and we will come back
            to you with next steps.
          </p>

          <PhoneActions />

          <div className="ccard" style={{ marginTop: 22 }}>
            <div className="crow">
              <span className="ic">
                <MailIcon />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </div>
            <div className="crow">
              <span className="ic">
                <PinIcon />
              </span>
              <div>
                <small>Office</small>
                <div className="v">{COMPANY.address}</div>
              </div>
            </div>
            <div className="crow">
              <span className="ic">
                <ClockIcon />
              </span>
              <div>
                <small>Hours</small>
                <div className="v">Open 24 hours, 7 days a week</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="form-card">
          {submitted ? (
            <div className="form-done">
              <span className="form-done-ic" aria-hidden="true">
                <CheckIcon />
              </span>
              <h3>Message ready to send</h3>
              <p>
                Your email app should have opened. If it did not, email us directly at{" "}
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> — or WhatsApp us for a
                faster reply.
              </p>
            </div>
          ) : (
            <>
              <h3 className="form-title">Send us a message</h3>
              <p className="form-sub">Fields marked * are required.</p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="field">
                  <label htmlFor="cf-name">Full name *</label>
                  <input
                    id="cf-name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "cf-name-err" : undefined}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="field-err" id="cf-name-err">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cf-phone">Phone / WhatsApp *</label>
                  <input
                    id="cf-phone"
                    type="tel"
                    placeholder="+971 XX XXX XXXX"
                    autoComplete="tel"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "cf-phone-err" : undefined}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p className="field-err" id="cf-phone-err">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cf-email">Email (optional)</label>
                  <input
                    id="cf-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "cf-email-err" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p className="field-err" id="cf-email-err">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cf-service">What do you need? *</label>
                  <select
                    id="cf-service"
                    aria-invalid={!!errors.service}
                    aria-describedby={errors.service ? "cf-service-err" : undefined}
                    defaultValue=""
                    {...register("service")}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceGroups.map((g) => (
                      <optgroup label={g.title} key={g.id}>
                        {g.services.map((s) => (
                          <option key={s.name}>{s.name}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option>Something else</option>
                  </select>
                  {errors.service && (
                    <p className="field-err" id="cf-service-err">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="cf-message">Message</label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    placeholder="Describe the job — where it is, and what needs doing."
                    {...register("message")}
                  />
                </div>

                <button type="submit" className="btn btn-call form-submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending…" : "Send message"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      <div className="wrap" style={{ marginTop: 40 }}>
        <div className="map-card">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d231612.2847684268!2d55.07873055!3d25.20484445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sae!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="ORJ Technical Services location — Dubai, UAE"
          />
        </div>
      </div>
    </section>
  );
}
