import { FaPhone } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdLocationPin } from "react-icons/md";
import { contact_us } from "../assets";
import { PageHero, Reveal } from "../components";

const details = [
  {
    icon: MdLocationPin,
    title: "Address:",
    lines: [
      "13 Jungle Avenue, East Legon, Accra.",
      "Digital Address: GA-329-6150 Ghana",
    ],
  },
  {
    icon: IoMdMail,
    title: "Email:",
    lines: [
      { text: "info@cancersupportnf.org", href: "mailto:info@cancersupportnf.org" },
      { text: "www.cancersupportnf.org", href: "https://www.cancersupportnf.org" },
    ],
  },
  {
    icon: FaPhone,
    title: "Phone number:",
    lines: [
      { text: "+233 55 268 9014", href: "tel:+233552689014" },
      { text: "+1 (301) 452-1462", href: "tel:+13014521462" },
    ],
  },
];

const Contact = () => {
  return (
    <div>
      <PageHero
        eyebrow="Contact with us"
        title="Contact Us"
        subtitle="Get in touch with us & stay updated"
        image={contact_us}
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="eyebrow">Contact with us</span>
            <h2 className="heading-lg mt-3">
              Get in <em className="text-brand-600">touch</em> with us & stay
              updated
            </h2>

            <ul className="mt-10 space-y-4">
              {details.map(({ icon: Icon, title, lines }, index) => (
                <Reveal as="li" key={title} delay={index * 0.08}>
                  <div className="card flex items-start gap-5 p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                        {title}
                      </h3>
                      {lines.map((line) =>
                        typeof line === "string" ? (
                          <p key={line} className="mt-1.5 text-ink">
                            {line}
                          </p>
                        ) : (
                          <a
                            key={line.text}
                            href={line.href}
                            className="mt-1.5 block break-words text-ink transition hover:text-brand-700"
                          >
                            {line.text}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="card p-6 md:p-10">
                <h2 className="heading-md">Leave us a message</h2>
                <form className="mt-8 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      Full name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full name"
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="text"
                      placeholder="Email.."
                      className="field-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-subject" className="field-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Subject"
                      className="field-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="field-label">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows="7"
                      placeholder="Message..."
                      className="field-input resize-y"
                    ></textarea>
                  </div>
                  <div className="sm:col-span-2">
                    <button className="btn-primary px-8">Send Message</button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
