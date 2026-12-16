import { useSearchParams } from "react-router";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Section from "@/components/ui/Section/Section";
import ContactForm from "@/features/contact/ContactForm/ContactForm";
import { contactDetails } from "@/data/contact";
import { services } from "@/data/services";
import Seo from '@/components/Seo/Seo'
import "./Contact.css";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const requested = searchParams.get("service");
  const initialService = services.some((s) => s.id === requested)
    ? requested
    : "";

  return (
    <>
      <Seo
        title="Contact"
        description="Tell Aenex Tech about your project and we'll reply with the next steps."
      />
      <PageHeader
        eyebrow="Contact us"
        title="Let's talk about your project"
        subtitle="Tell us what you have in mind and we'll reply with the next steps."
      />

      <Section>
        <div className="contact__layout">
          <aside className="contact__info">
            <h2 className="contact__heading">Get in touch</h2>
            <p className="contact__lead">
              Prefer to reach out directly? Use any of the details below.
            </p>

            <ul className="contact__list">
              {contactDetails.map(({ label, value, href, icon: Icon }) => (
                <li key={label} className="contact__item">
                  <span className="contact__icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="contact__label">{label}</p>
                    {href ? (
                      <a href={href} className="contact__value">
                        {value}
                      </a>
                    ) : (
                      <p>{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <ContactForm key={initialService} initialService={initialService} />
        </div>
      </Section>
    </>
  );
}
