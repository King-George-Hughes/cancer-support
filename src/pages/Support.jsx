import { Helmet } from "react-helmet-async";
import { FaHeart } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import {
  home_banner_bg,
  master_card,
  paypal,
  skrill,
  support2,
  visa,
} from "../assets";
import { PageHero, Reveal } from "../components";
const currentUrl = window.location.href;

const PAYPAL_URL = "https://www.paypal.com/biz/fund?id=B7HXR6LVB49V8";

const methods = [
  {
    name: "Access Bank",
    lines: [
      "Name: Cancer Support Network Foundation",
      "Cedi Account: 0070225809691 (SWIFT CODE: ABNGGHAC)",
      "USD Account: 0071015809691",
    ],
  },
  {
    name: "MTN Momo",
    lines: [
      "Number: 053 046 2998",
      "Name: Cancer Support Network Foundation LBG",
    ],
  },
  { name: "Zelle", lines: ["Csnetworkgh@gmail.com"] },
  { name: "Cash App", lines: ["CSNF"] },
];

const logos = [
  { src: visa, alt: "visa" },
  { src: skrill, alt: "skrill" },
  { src: master_card, alt: "mater-card" },
  { src: paypal, alt: "paypl" },
];

const Support = () => {
  return (
    <div>
      <Helmet>
        <title>Support us</title>
        <meta
          name="description"
          content="Access Bank, MTN Momo, Cash App, Paypal."
        />
        <link rel="canonical" href={currentUrl} />
      </Helmet>

      <PageHero
        eyebrow="Welcome to Cancer Support Ghana"
        title="Support Us"
        image={home_banner_bg}
      >
        <a
          href={PAYPAL_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-primary px-7 py-3.5"
        >
          <FaHeart className="text-xs" />
          Donate Paypal Here
        </a>
      </PageHero>

      <section className="section">
        <div className="container grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <span className="eyebrow">Welcome to Cancer Support Ghana</span>
            <h2 className="heading-lg mt-3">
              Support <em className="text-brand-600">Us</em>
            </h2>
            <div className="mt-8 overflow-hidden rounded-4xl bg-sand-100">
              <img src={support2} alt="" className="w-full object-cover" />
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1 xl:grid-cols-2">
            {methods.map((m, index) => (
              <Reveal key={m.name} delay={index * 0.06} className="h-full">
                <div className="card h-full p-6">
                  <h3 className="font-display text-xl font-semibold text-brand-700">
                    {m.name}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {m.lines.map((line) => (
                      <li
                        key={line}
                        className="break-words leading-relaxed text-ink-soft"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container">
          <Reveal>
            <div className="card flex flex-col gap-8 bg-sand-50 p-6 md:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="heading-md">We accept these payments</h2>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {logos.map((logo) => (
                    <span
                      key={logo.alt}
                      className="flex h-14 items-center rounded-xl border border-ink/5 bg-white px-4"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="h-8 w-auto object-contain"
                      />
                    </span>
                  ))}
                </div>
              </div>
              <a
                href={PAYPAL_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-primary shrink-0 px-8 py-4 text-base"
              >
                Donate Paypal Here
                <HiArrowRight />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Support;
