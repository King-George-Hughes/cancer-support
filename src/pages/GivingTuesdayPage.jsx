import { Helmet } from "react-helmet-async";
import toast from "react-hot-toast";
import { FaHeart, FaRegCopy } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { home_banner_bg, master_card, paypal, skrill, visa } from "../assets";
import { PageHero, Reveal } from "../components";

const PAYPAL_URL = "https://www.paypal.com/biz/fund?id=B7HXR6LVB49V8";

const waysToGive = [
  { name: "Zelle", value: "Csnetworkgh@gmail.com" },
  { name: "Cash App", value: "$CSNF" },
  { name: "Venmo", value: "Csnetworkgh@gmail.com" },
  {
    name: "Mobile Money (Ghana)",
    value: "0530462998",
    note: "Account Name: CANCER SUPPORT NETWORK FOUNDATION LBG",
  },
];

const cardLogos = [
  { src: visa, alt: "Visa" },
  { src: skrill, alt: "Skrill" },
  { src: master_card, alt: "Mastercard" },
  { src: paypal, alt: "PayPal" },
];

const copyToClipboard = async (label, value) => {
  try {
    await navigator.clipboard.writeText(value);
    toast.success(`${label} details copied`);
  } catch {
    toast.error("Couldn't copy. Please copy it manually.");
  }
};

const GivingTuesdayPage = () => {
  const currentUrl = "https://cancersupportnf.org/giving-tuesday";
  const pageTitle = "Giving Tuesday | Cancer Support Network Foundation";
  const pageDescription =
    "This Giving Tuesday, the Cancer Support Network Foundation (CSNF) is appealing to your kindness and generosity to help us continue our mission of supporting cancer patients and survivors. Give hope, give support, make a difference.";

  return (
    <div>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={currentUrl} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta
          property="og:image"
          content="https://cancersupportnf.org/banner.png"
        />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={currentUrl} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta
          property="twitter:image"
          content="https://cancersupportnf.org/banner.png"
        />
      </Helmet>

      <PageHero
        eyebrow="#GivingTuesday"
        title={
          <>
            Giving <span className="italic text-brand-300">Tuesday</span>
          </>
        }
        subtitle="💜 Give Hope, Give Support, Make a Difference! 💜"
        image={home_banner_bg}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#ways-to-give" className="btn-primary px-7 py-3.5">
            <FaHeart className="text-xs" /> Ways to give
          </a>
          <a
            href={PAYPAL_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost-light px-7 py-3.5"
          >
            Donate with PayPal
          </a>
        </div>
      </PageHero>

      {/* Appeal */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Our appeal</span>
            <div className="mt-6 space-y-6 text-lg leading-relaxed text-ink-soft md:text-xl">
              <p>
                This Giving Tuesday, the Cancer Support Network Foundation (CSNF)
                is appealing to your kindness and generosity to help us continue
                our mission of supporting cancer patients and survivors.
              </p>
              <p>
                For someone battling cancer, a little help can make a tremendous
                difference. Your generosity can help provide access to
                treatment, medications, essential care, and support for
                individuals navigating the difficult journey of cancer.
              </p>
              <p>
                Every donation, no matter the amount, brings hope, eases a
                burden, and reminds someone that they are not alone in this
                fight.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-4xl bg-brand-50 p-8 md:p-10">
              <p className="font-display text-2xl font-semibold leading-snug text-brand-900 md:text-3xl">
                Today, we invite you to partner with us. Give generously. Share
                this appeal. Help us make a difference, one life at a time.
              </p>
              <p className="mt-6 text-lg text-brand-800">
                💜 Kindly donate to support the Cancer Support Network
                Foundation.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Ways to give */}
      <section id="ways-to-give" className="section scroll-mt-20 bg-sand-50">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Ways to give</span>
            <h2 className="heading-lg mt-3">Complete your donation</h2>
          </Reveal>

          {/* PayPal / cards */}
          <Reveal delay={0.05}>
            <div className="card mt-10 flex flex-col gap-8 p-6 md:flex-row md:items-center md:justify-between md:p-10">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  We accept these payments
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {cardLogos.map((logo) => (
                    <div
                      key={logo.alt}
                      className="flex h-12 w-20 items-center justify-center rounded-xl border border-ink/10 bg-white p-2"
                    >
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <a
                href={PAYPAL_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-primary px-8 py-4 text-base md:text-lg"
              >
                Donate Paypal Here <HiArrowRight />
              </a>
            </div>
          </Reveal>

          {/* Other methods */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {waysToGive.map((method, index) => (
              <Reveal key={method.name} delay={0.05 * (index + 1)} className="h-full">
                <div className="card flex h-full flex-col p-6 md:p-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-brand-600">
                    {method.name}
                  </p>
                  <p className="mt-3 break-all font-display text-2xl font-semibold text-ink">
                    {method.value}
                  </p>
                  {method.note && (
                    <p className="mt-2 text-sm text-ink-soft">{method.note}</p>
                  )}
                  <button
                    type="button"
                    onClick={() => copyToClipboard(method.name, method.value)}
                    className="btn-outline mt-6 self-start px-4 py-2 text-sm md:text-sm"
                  >
                    <FaRegCopy /> Copy
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="section">
        <Reveal className="container max-w-3xl text-center">
          <p className="lead">
            Together, we can bring hope, restore dignity, and make the cancer
            journey a little less difficult for those who need us.
          </p>
          <p className="heading-md mt-6">
            Your kindness can make a difference. Give today. Give hope. Save
            lives. 💜
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {[
              "#GivingTuesday",
              "#CSNF",
              "#CancerSupportNetworkFoundation",
              "#GiveHope",
              "#SupportCancerPatients",
              "#TogetherWeCan",
            ].map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </section>
    </div>
  );
};

export default GivingTuesdayPage;
