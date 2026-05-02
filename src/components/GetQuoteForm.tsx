import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Phone, Mail, Building2, Pipette, Ruler, Hash,
  Droplets, MapPin, FileText, CheckCircle2, ArrowLeft, Send
} from "lucide-react";

const pipeMaterials = ["PVC", "HDPE", "Steel", "Copper"];
const applicationTypes = ["Water Supply", "Drainage", "Industrial", "Agriculture"];

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  company: string;
  pipeMaterial: string;
  pipeSize: string;
  quantity: string;
  applicationType: string;
  deliveryLocation: string;
  additionalRequirements: string;
}

const initialForm: FormData = {
  fullName: "",
  phone: "",
  email: "",
  company: "",
  pipeMaterial: "",
  pipeSize: "",
  quantity: "",
  applicationType: "",
  deliveryLocation: "",
  additionalRequirements: "",
};

interface GetQuoteFormProps {
  onBack: () => void;
}

export default function GetQuoteForm({ onBack }: GetQuoteFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (key: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^[+]?[\d\s()-]{7,15}$/.test(form.phone.trim()))
      e.phone = "Enter a valid phone number";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address";
    if (!form.pipeMaterial) e.pipeMaterial = "Select a pipe material";
    if (!form.pipeSize.trim()) e.pipeSize = "Pipe size is required";
    if (!form.quantity.trim()) e.quantity = "Quantity is required";
    if (!form.applicationType) e.applicationType = "Select an application type";
    if (!form.deliveryLocation.trim()) e.deliveryLocation = "Delivery location is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20">
        <motion.div
          className="surface-card p-10 text-center rounded-2xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="w-16 h-16 rounded-full bg-success/15 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="h-8 w-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Quote Request Submitted!</h2>
          <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
            Thank you, <strong>{form.fullName}</strong>. Our team will review your requirements and get back to you within 24 hours.
          </p>
          <div className="flex items-center justify-center gap-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => { setSubmitted(false); setForm(initialForm); }}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
            >
              Submit Another Quote
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onBack}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-card text-foreground border border-border hover:bg-secondary"
            >
              Back to Home
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Header */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        <h1 className="text-2xl font-bold text-foreground">Get a Quote</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Fill in the details below and our team will prepare a customized quote for you.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        className="surface-card rounded-2xl p-8 space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
      >
        {/* Contact Info */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Contact Information</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field icon={User} label="Full Name *" error={errors.fullName}>
              <input value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="John Doe" />
            </Field>
            <Field icon={Phone} label="Phone Number *" error={errors.phone}>
              <input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" type="tel" />
            </Field>
            <Field icon={Mail} label="Email Address *" error={errors.email}>
              <input value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.com" type="email" />
            </Field>
            <Field icon={Building2} label="Company Name" error={errors.company}>
              <input value={form.company} onChange={(e) => set("company", e.target.value)} placeholder="Optional" />
            </Field>
          </div>
        </fieldset>

        <hr className="border-border" />

        {/* Product Details */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Product Details</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field icon={Pipette} label="Pipe Material *" error={errors.pipeMaterial}>
              <select value={form.pipeMaterial} onChange={(e) => set("pipeMaterial", e.target.value)}>
                <option value="">Select material</option>
                {pipeMaterials.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </Field>
            <Field icon={Ruler} label="Pipe Size (inches/mm) *" error={errors.pipeSize}>
              <input value={form.pipeSize} onChange={(e) => set("pipeSize", e.target.value)} placeholder='e.g. 4 inches / 110mm' />
            </Field>
            <Field icon={Hash} label="Quantity Required *" error={errors.quantity}>
              <input value={form.quantity} onChange={(e) => set("quantity", e.target.value)} placeholder="e.g. 500 meters" />
            </Field>
            <Field icon={Droplets} label="Application Type *" error={errors.applicationType}>
              <select value={form.applicationType} onChange={(e) => set("applicationType", e.target.value)}>
                <option value="">Select application</option>
                {applicationTypes.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </Field>
          </div>
        </fieldset>

        <hr className="border-border" />

        {/* Delivery & Notes */}
        <fieldset className="space-y-4">
          <legend className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">Delivery & Additional Info</legend>
          <Field icon={MapPin} label="Delivery Location *" error={errors.deliveryLocation}>
            <input value={form.deliveryLocation} onChange={(e) => set("deliveryLocation", e.target.value)} placeholder="City, State" />
          </Field>
          <Field icon={FileText} label="Additional Requirements">
            <textarea
              value={form.additionalRequirements}
              onChange={(e) => set("additionalRequirements", e.target.value)}
              placeholder="Any specific requirements, certifications, or notes..."
              rows={4}
            />
          </Field>
        </fieldset>

        {/* Submit */}
        <div className="flex items-center justify-end pt-2">
          <motion.button
            type="submit"
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 transition-colors"
          >
            <Send className="h-4 w-4" />
            Request Quote
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
}

/* ═══════ Reusable Field Wrapper ═══════ */
function Field({
  icon: Icon,
  label,
  error,
  children,
}: {
  icon: React.ElementType;
  label: string;
  error?: string;
  children: React.ReactElement;
}) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-1.5 text-xs font-medium text-foreground">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
        {label}
      </label>
      <div
        className={`flex rounded-xl border bg-background transition-colors focus-within:ring-2 focus-within:ring-primary/30 focus-within:border-primary ${
          error ? "border-destructive" : "border-border"
        } [&>input]:w-full [&>input]:bg-transparent [&>input]:px-3.5 [&>input]:py-2.5 [&>input]:text-sm [&>input]:text-foreground [&>input]:outline-none [&>input]:placeholder:text-muted-foreground [&>select]:w-full [&>select]:bg-transparent [&>select]:px-3.5 [&>select]:py-2.5 [&>select]:text-sm [&>select]:text-foreground [&>select]:outline-none [&>textarea]:w-full [&>textarea]:bg-transparent [&>textarea]:px-3.5 [&>textarea]:py-2.5 [&>textarea]:text-sm [&>textarea]:text-foreground [&>textarea]:outline-none [&>textarea]:placeholder:text-muted-foreground [&>textarea]:resize-none`}
      >
        {children}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
