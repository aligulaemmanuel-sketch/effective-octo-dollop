"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.email("Please enter a valid email"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().trim().min(20, "Please add at least 20 characters"),
  website: z.string().optional()
});
type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({resolver: zodResolver(schema)});
  function submit(data: FormData) {
    setStatus("Sending your enquiry...");
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Unable to send the enquiry.");
        setStatus("Your enquiry was sent successfully.");
        reset();
      })
      .catch((error: Error) => setStatus(error.message));
  }
  return (
    <section className="theme-dark-section py-24" id="contact">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[.9fr_1.1fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">05 / Contact</p><h2 className="mt-3 text-5xl font-bold leading-tight">Have an idea?<br/><span className="text-[#65dbea]">Let&apos;s make it useful.</span></h2>
          <p className="mt-6 max-w-md leading-8 text-[#9dafbb]">Tell me what you need, your timeline and an approximate budget. I’ll respond with practical next steps—whether you need a website, software, AWS support or creative production.</p>
          <p className="mt-3 max-w-md text-xs leading-5 text-[#9dafbb]">Your details are stored in the contact database so I can respond to your enquiry.</p>
          <a className="mt-8 block font-bold" href="mailto:aligulaemmanuel@gmail.com">aligulaemmanuel@gmail.com</a>
          <a className="mt-3 block font-bold text-[#65dbea]" href="https://wa.me/254790197316" target="_blank" rel="noopener">+254 790 197 316 · WhatsApp</a>
          <a className="mt-3 block font-bold text-[#65dbea]" href="https://www.linkedin.com/in/aligula-emmanuel-12tm/" target="_blank" rel="noopener">LinkedIn · Professional profile</a>
        </div>
        <form onSubmit={handleSubmit(submit)} className="glass-card grid gap-4 rounded-[22px] p-7 text-[var(--text-primary)]" noValidate>
          <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" {...register("website")} tabIndex={-1} autoComplete="off"/>
          </div>
          <label className="grid gap-2 text-sm font-bold">Name<input {...register("name")} className="rounded-lg border border-[#07111f]/15 p-3" placeholder="Your name"/>{errors.name && <span className="text-xs text-red-600">{errors.name.message}</span>}</label>
          <label className="grid gap-2 text-sm font-bold">Email<input {...register("email")} type="email" className="rounded-lg border border-[#07111f]/15 p-3" placeholder="you@example.com"/>{errors.email && <span className="text-xs text-red-600">{errors.email.message}</span>}</label>
          <label className="grid gap-2 text-sm font-bold">Service<select {...register("service")} className="rounded-lg border border-[#07111f]/15 p-3"><option value="">Choose a service</option><option>Web or software development</option><option>AWS cloud services</option><option>Photography</option><option>Videography or editing</option><option>Monthly digital support</option></select>{errors.service && <span className="text-xs text-red-600">{errors.service.message}</span>}</label>
          <label className="grid gap-2 text-sm font-bold">Project details<textarea {...register("message")} rows={5} className="rounded-lg border border-[#07111f]/15 p-3" placeholder="Describe your project, timeline and budget"/>{errors.message && <span className="text-xs text-red-600">{errors.message.message}</span>}</label>
          <button className="rounded-full bg-[#65dbea] px-5 py-4 font-bold">Send enquiry</button><p className="text-sm text-[#3e7e88]" role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
