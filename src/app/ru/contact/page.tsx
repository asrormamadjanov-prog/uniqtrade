import { Mail, MapPin, Phone } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { content, company } from "@/lib/content";
import { QuoteForm } from "@/components/QuoteForm";
import { RequestGuide } from "@/components/RequestGuide";

export default function RuContact() {
  const c = content.ru;
  return (
    <>
      <SiteHeader lang="ru" />
      <section className="content-section contact-section">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">{c.contact.eyebrow}</span>
            <h1 className="section-title">{c.contact.title}</h1>
            <p className="section-text">{c.contact.text}</p>
            <div className="contact-details">
              <div className="contact-detail"><Mail size={18} /><div><small>Email</small><span>{company.email}</span></div></div>
              <div className="contact-detail"><Phone size={18} /><div><small>Телефон</small><span>{company.phoneDisplay}</span></div></div>
              <div className="contact-detail"><MapPin size={18} /><div><small>Адрес</small><span>{company.address[0]}<br />{company.address[1]}<br />{company.address[2]}</span></div></div>
            </div>
            <RequestGuide lang="ru" />
          </div>
          <QuoteForm lang="ru" />
        </div>
      </section>
      <section className="contact-image-band">
        <div className="container"><span className="eyebrow">UNIQ TRADE INC.</span><h2>Промышленное снабжение. Практичный поиск. Координация поставки.</h2></div>
      </section>
      <SiteFooter lang="ru" />
    </>
  );
}
