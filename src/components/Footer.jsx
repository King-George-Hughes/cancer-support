import { FaFacebookF, FaHeart, FaInstagram, FaTwitter } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { MdLocationPin, MdPhone } from "react-icons/md";
import { Link } from "react-router-dom";

const mapsUrl =
  "https://www.google.com/maps/place/13+Jungle+Ave,+Accra/@5.6359749,-0.1499459,17z/data=!3m1!4b1!4m6!3m5!1s0xfdf9b52b1b59443:0xa78e95de8ae3c1fd!8m2!3d5.6359749!4d-0.1499459!16s%2Fg%2F11hcz5mmqr?entry=ttu";

const quickLinks = [
  { name: "About us", url: "/about" },
  { name: "Events", url: "/event" },
  { name: "Gallery", url: "/gallery" },
  { name: "Resources", url: "/resources" },
  { name: "Contact", url: "/contact" },
];

const involvedLinks = [
  { name: "Support us", url: "/support" },
  { name: "Get involved", url: "/get_involved" },
  { name: "Giving Tuesday", url: "/giving-tuesday" },
  { name: "Survivors Month", url: "/survivor" },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF, href: "#" },
  { label: "Twitter", icon: FaTwitter, href: "#" },
  { label: "Instagram", icon: FaInstagram, href: "#" },
];

const Footer = () => {
  return (
    <footer className="bg-ink pt-16 text-white/70 md:pt-20">
      {/* Call to action band */}
      <div className="container">
        <div className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-10 text-center shadow-lift md:px-12 md:py-12 md:text-left">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-white/5" />
          <div className="relative flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
                No one should face cancer alone.
              </h2>
              <p className="mt-2 max-w-xl text-white/80">
                Your gift helps patients get treatment, medication and care.
              </p>
            </div>
            <Link to="/support" className="btn-light shrink-0">
              <FaHeart className="text-xs" />
              Donate today
            </Link>
          </div>
        </div>
      </div>

      <div className="container grid gap-12 pb-14 pt-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-display text-2xl font-semibold text-white">
            Cancer Support Network Foundation
          </p>
          <p className="mt-4 max-w-md leading-relaxed">
            A non-profit cancer care initiative, born out of compassion to care
            for and support persons affected by cancer.
          </p>
          <ul className="mt-6 flex gap-3">
            {socials.map(({ label, icon: Icon, href }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition hover:bg-brand-600"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
            Explore
          </h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.url}>
                <Link to={l.url} className="transition hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
            Get involved
          </h3>
          <ul className="mt-5 space-y-3">
            {involvedLinks.map((l) => (
              <li key={l.url}>
                <Link to={l.url} className="transition hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-white">
            Contact
          </h3>
          <ul className="mt-5 space-y-4">
            <li>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="flex gap-3 transition hover:text-white">
                <MdLocationPin className="mt-1 shrink-0 text-brand-400" size={18} />
                Olusegun Obasanjo Way, Near Accra Girls Senior High School
              </a>
            </li>
            <li>
              <a href="tel:+233552689014" className="flex gap-3 transition hover:text-white">
                <MdPhone className="mt-1 shrink-0 text-brand-400" size={18} />
                +233 552 689 014
              </a>
            </li>
            <li>
              <a href="tel:+13014521462" className="flex gap-3 transition hover:text-white">
                <MdPhone className="mt-1 shrink-0 text-brand-400" size={18} />
                +1 (301) 452-1462
              </a>
            </li>
            <li>
              <a href="mailto:info@cancersupportnf.org" className="flex gap-3 break-all transition hover:text-white">
                <IoMdMail className="mt-1 shrink-0 text-brand-400" size={18} />
                info@cancersupportnf.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} Cancer Support Network Foundation. All
            rights reserved.
          </p>
          <p className="text-white/50">Caring · Supporting · Advocating</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
