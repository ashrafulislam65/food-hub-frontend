"use client";

import { site } from "@/lib/site";

export default function ContactForm() {
  function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = `নাম: ${data.get("name")}\n${data.get("message")}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  }

  return (
    <form onSubmit={send} className="space-y-3 rounded-lg border p-4">
      <input name="name" required placeholder="আপনার নাম" className="w-full rounded border p-2" />
      <textarea name="message" required rows={4} placeholder="আপনার মেসেজ" className="w-full rounded border p-2" />
      <button className="w-full rounded bg-brand py-2 text-white">WhatsApp এ পাঠান</button>
    </form>
  );
}