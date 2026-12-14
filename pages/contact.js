import { useState } from "react";
import Head from "next/head";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import PageHero from "@/components/PageHero";

const PHONE_LINKS = [
  { label: "01792-292310", href: "tel:01792292310" },
  { label: "+91 93174-27672", href: "tel:+919317427672" },
  { label: "+91 80919-05962", href: "tel:+918091905962" },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submittedVia, setSubmittedVia] = useState("");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      nextErrors.message = "Please enter your message or enquiry.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(
      `School Enquiry from ${formData.name.trim()} — D.A.V. Subathu`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    setSubmittedVia("email");
    window.location.href = `mailto:davsubathu@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleWhatsAppSend = () => {
    if (!validate()) return;
    const text = encodeURIComponent(
      `Hello D.A.V. Subathu,\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nEnquiry: ${formData.message.trim()}`
    );
    setSubmittedVia("whatsapp");
    window.open(`https://wa.me/919317427672?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <Head>
        <title>Contact Us — D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu</title>
        <meta
          name="description"
          content="Contact D.A.V. (Devbhoomi Adarsh Vidyalaya), Subathu, Distt. Solan (H.P.) via phone, email, WhatsApp, or visit our campus."
        />
      </Head>

      <div className="space-y-12 md:space-y-16 pb-10">
        <PageHero
          eyebrow="Contact & Campus Visit"
          title="Get in Touch with Us"
          subtitle="Have questions about admissions, school timings, or campus visits? Our office team is here to assist you."
          facts={[
            { label: "Office Phone", value: "01792-292310 / 93174-27672" },
            { label: "Email", value: "davsubathu@gmail.com" },
            {
              label: "Campus",
              value: "Subathu, Distt. Solan (H.P.)",
              highlight: true,
              spanFullOnMobile: true,
            },
          ]}
        />

        {/* Contact Form and Information */}
        <section aria-label="Contact form and school details">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Fill in your enquiry below and send it directly through your email
                app or WhatsApp.
              </p>

              <form onSubmit={handleEmailSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    inputMode="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-slate-700 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Write your admission or school enquiry..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-rose-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 px-6 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppSend}
                    className="btn-press inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-sm"
                  >
                    <FaWhatsapp className="h-4 w-4" />
                    Send via WhatsApp
                  </button>
                </div>

                {submittedVia && (
                  <p className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-sm font-medium text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    {submittedVia === "email"
                      ? "Your email draft has been opened to davsubathu@gmail.com."
                      : "WhatsApp chat opened with your enquiry details."}
                  </p>
                )}
              </form>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-7 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Contact Information
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Reach out by telephone, email, or visit our campus office
                  during school hours.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4">
                    <Phone className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Phone Numbers
                      </p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-semibold text-slate-800">
                        {PHONE_LINKS.map((phone) => (
                          <a
                            key={phone.href}
                            href={phone.href}
                            className="hover:text-blue-700 transition-colors"
                          >
                            {phone.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4">
                    <Mail className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Email Address
                      </p>
                      <a
                        href="mailto:davsubathu@gmail.com"
                        className="text-sm font-semibold text-slate-800 hover:text-blue-700 transition-colors"
                      >
                        davsubathu@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-white border border-slate-200 p-4">
                    <MapPin className="h-5 w-5 text-blue-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        School Address
                      </p>
                      <p className="text-sm font-medium text-slate-800 leading-relaxed">
                        Vill. Kalyan (Near Kainchi Mod), P.O. Subathu, Teh.
                        Kasauli, Distt. Solan, HP-173206
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section aria-labelledby="visit-us-heading">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
              Campus Location
            </p>
            <h2
              id="visit-us-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900"
            >
              Visit Us in Subathu
            </h2>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm bg-slate-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109452.05172047639!2d76.82383060455321!3d30.987874141088334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390563ea20ecb7ad%3A0x2f4eaac9fbbc3e74!2sD.A.V.%20Subathu!5e0!3m2!1sen!2sin!4v1737188087364!5m2!1sen!2sin"
              width="100%"
              height="420"
              allowFullScreen
              loading="lazy"
              title="D.A.V. Subathu on Google Maps"
              className="border-0 w-full"
            />
          </div>
        </section>
      </div>
    </>
  );
}
