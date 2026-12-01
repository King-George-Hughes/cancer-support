import { Helmet } from "react-helmet-async";
import { FaPhone } from "react-icons/fa";
import { about, home_banner_bg } from "../assets";
import { boardMembers } from "../data/data";
import { BoardMember, PageHero, Reveal, SectionHeading } from "../components";
const currentUrl = window.location.href;

const pillars = [
  {
    title: "Mission",
    text: "Cancer Support Network Foundation’s mission is to provide help and inspire those affected by cancer through education and quality social and emotional support services.",
  },
  {
    title: "Vision",
    text: "A world where lives are not threatened by cancer and no one affected by cancer feels alone.",
  },
  {
    title: "Direct Support",
    text: "Whether you want to learn about treatment options, get advice on coping with side effects, or have questions about health insurance, we’re here to help.",
  },
  {
    title: "Our Focus",
    text: "We aim to educate the public about cancer, advocate for better care and help strengthen and encourage patients to fight back to good health.",
  },
  {
    title: "Our Commitment",
    text: "We are committed to helping people affected by cancer through support groups, educational forums, financial, physical and emotional support services.",
  },
  {
    title: "We journey with you",
    text: "We empower, educate and support affected persons through their cancer journey. At Cancer Support Network Foundation, we truly believe no one fights cancer alone.",
  },
];

const groundTeam = [
  { name: "Dr. Juliet Appiah Quansah", role: "C.E.O" },
  { name: "Akwasi Osei Owusu", role: "President" },
  { name: "Dr Naana Aboagye Asare", role: "Vice Chair" },
  { name: "Benjamin Ato Quansah", role: "Treasurer" },
  { name: "Ramatu Sumani", role: "Orginzer" },
  { name: "Ms Liticia Asumeng", role: "Finance Team Member" },
  { name: "Blaise Ackom", role: "Secretary" },
  { name: "Derrick Selorm", role: "Media & Publicity" },
  { name: "Richard Mumuni", role: "Media & Publicity" },
  { name: "Raissa Sambou", role: "Media & Publicity" },
];

const initials = (name) =>
  name
    .replace(/^(Dr\.?|Ms|Mrs\.?|Mr\.?)\s+/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About us</title>
        <meta
          name="description"
          content="Cancer Support Network Foundation is a cancer care initiative.
                We are not for profit organization born out of compassion, to
                care and to support persons affected by cancer. Our primary goal
                is to help affected individuals and their families through their
                cancer journey, as we believe no one should journey alone."
        />
        <link rel="canonical" href={currentUrl} />
      </Helmet>

      <PageHero
        eyebrow="Welcome to Cancer Support Network Foundation"
        title="About Us"
        subtitle={
          <>
            A world where <em className="text-brand-300">cancer</em> will not
            exist
          </>
        }
        image={home_banner_bg}
      />

      {/* Who we are */}
      <section className="section">
        <div className="container grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">About Us</span>
            <h2 className="heading-lg mt-3">
              No one should journey <em className="text-brand-600">alone</em>.
            </h2>
            <p className="body-copy mt-6">
              Cancer Support Network Foundation is a cancer care initiative. We
              are a non-profit organization born out of compassion, to care and
              to support persons affected by cancer. Our primary goal is to help
              affected individuals and their families through their cancer
              journey, as we believe no one should journey alone.
            </p>
            <a
              href="tel:+233552689014"
              className="card mt-8 inline-flex items-center gap-4 p-5 transition hover:shadow-lift"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <FaPhone />
              </span>
              <span>
                <span className="block text-sm font-medium text-ink-muted">
                  Phone number:
                </span>
                <span className="block text-lg font-semibold">
                  +233 55 268 9014
                </span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-4xl bg-sand-100">
              <img src={about} alt="" className="w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission, vision, values */}
      <section className="section bg-sand-50">
        <div className="container">
          <SectionHeading
            eyebrow="What drives us"
            title="Our mission & values"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, index) => (
              <Reveal key={p.title} delay={(index % 3) * 0.08} className="h-full">
                <div className="card h-full p-7">
                  <span className="font-display text-sm font-semibold text-brand-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Team"
            title={
              <>
                We are here to help{" "}
                <em className="text-brand-600">strenghten</em> you
              </>
            }
            align="center"
          />

          <h3 className="heading-md mt-16">The Board</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {boardMembers.map(({ id, name, image, position }, index) => (
              <BoardMember
                key={id}
                position={position}
                name={name}
                image={image}
                index={index}
              />
            ))}
          </div>

          <h3 className="heading-md mt-20">Team on the ground</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {groundTeam.map((member) => (
              <li
                key={member.name}
                className="card flex items-center gap-4 p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ocean-50 font-semibold text-ocean-700">
                  {initials(member.name)}
                </span>
                <span>
                  <span className="block font-semibold">{member.name}</span>
                  <span className="block text-sm text-ink-muted">
                    {member.role}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
