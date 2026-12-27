import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata = { title: "যোগাযোগ" };

export default function ContactPage() {
  return (
    <div className="py-6">
      <h1 className="mb-6 text-3xl font-bold">যোগাযোগ</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <p><b>ঠিকানা:</b> {site.address}</p>
          <p><b>ফোন:</b> <a href={`tel:${site.phone}`} className="text-brand">{site.phone}</a></p>
          <p><b>WhatsApp:</b> <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-brand">{site.phone}</a></p>
          <p><a href={site.facebook} target="_blank" rel="noopener noreferrer" className="text-brand">Facebook Page</a></p>
        </div>
        <ContactForm />
      </div>
      <iframe title="Map" loading="lazy" className="mt-6 h-72 w-full rounded-lg border"
        src="https://maps.google.com/maps?q=Khajura%2C%20Jessore&z=13&output=embed" />
    </div>
  );
}