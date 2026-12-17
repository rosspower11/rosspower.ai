import { websiteEnquiryTypes } from "@/content/contact";
import { contact, keynotes } from "@/content/onepage";
import { ContactForm } from "@rosspower/ui/components/ContactForm";

/**
 * Contact closes the page on the other palette (paper on the charcoal site, charcoal on the paper one),
 * as the closing band does on aipowered.xyz. Every "Book Ross" button lands here.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="flip w-full py-[clamp(64px,9vw,128px)]">
      <div className="wrap grid gap-x-10 gap-y-12 laptop:grid-cols-12">
        <div className="flex flex-col laptop:col-span-5">
          <p className="tag">{contact.label}</p>
          <h2 id="contact-title" className="statement" data-rise>
            {contact.title}
          </h2>
          <p className="lede mt-6" data-rise>
            {contact.lede}
          </p>
        </div>
        <div className="laptop:col-span-7">
          <ContactForm source="website" thanks={contact.thanks} talks={keynotes} types={websiteEnquiryTypes} />
        </div>
      </div>
    </section>
  );
}
