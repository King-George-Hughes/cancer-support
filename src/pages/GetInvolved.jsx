import { FaHeart, FaPhone } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { IoMdMail } from "react-icons/io";
import { MdAccessTime, MdLocationPin } from "react-icons/md";
import { Link } from "react-router-dom";
import { home_banner_bg } from "../assets";
import { PageHero, Reveal, SectionHeading } from "../components";

const VideoFrame = ({ src }) => (
  <div className="overflow-hidden rounded-3xl bg-ink shadow-lift">
    <video src={src} controls playsInline className="aspect-video w-full" />
  </div>
);

VideoFrame.propTypes = {
  src: (props, name) =>
    typeof props[name] === "string" ? null : new Error("src must be a string"),
};

const GetInvolved = () => {
  return (
    <div>
      <PageHero
        eyebrow="Get Involved"
        title="Volunteer"
        subtitle={
          <>
            Sign up as a <em className="text-brand-300">Volunteer</em>
          </>
        }
        image={home_banner_bg}
      />

      {/* Volunteer intro */}
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Get Involved</span>
            <h2 className="heading-lg mt-3">
              Sign up as a <em className="text-brand-600">Volunteer</em>
            </h2>
            <p className="body-copy mt-6">
              Volunteering has a meaningful, positive impact on your community
              and it offers even greater benefits for you, the volunteer. The
              following is an example of one such benefit. Volunteering is the
              perfect vehicle to discover something you are really good at and
              to develop a new skill in.
            </p>
            <p className="body-copy mt-5">
              We greatly appreciate your help as a volunteer at Cancer Support
              Network Foundation. With your help and support, we are able to
              achieve our goals and make sure nobody walks the cancer journey
              alone. God bless you for your support.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="card bg-sand-50 p-7 md:p-8">
              <h3 className="font-display text-xl font-semibold">
                Reach our volunteer team
              </h3>
              <ul className="mt-6 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <FaPhone />
                  </span>
                  <a
                    href="tel:+233552689014"
                    className="self-center text-lg font-semibold transition hover:text-brand-700"
                  >
                    (+233) 552-689-014
                  </a>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <MdAccessTime size={20} />
                  </span>
                  <span className="self-center text-ink-soft">
                    Available from 10:00 - 19:00
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <MdLocationPin size={20} />
                  </span>
                  <span className="self-center text-ink-soft">
                    Address: Teshie Nungua Estate, Avvcra
                  </span>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                    <IoMdMail size={20} />
                  </span>
                  <span className="self-center break-all text-ink-soft">
                    Email: info@cancersupport.org
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stories */}
      <section className="section bg-sand-50">
        <div className="container">
          <SectionHeading
            eyebrow="In the community"
            title="Our work in action"
            align="center"
          />

          {/* Kenyasi awareness */}
          <div className="mx-auto mt-14 max-w-4xl">
            <Reveal>
              <h3 className="heading-md text-center">
                Breast Cancer Awareness in Kenyasi
              </h3>
              <div className="mt-8">
                <VideoFrame src="/vid2.mp4" />
              </div>
              <p className="body-copy mt-8">
                As part of Breast Cancer Awareness Month, Cancer Support Network
                Foundation (CSNF) organized a health screening event at OLA Girls
                School in Kenyasi, Ahafo Region. Students and teachers were
                screened for breast cancer and also had checks for blood pressure
                and diabetes. This initiative is part of CSNF’s commitment to
                promoting early detection and providing accessible health care
                across Ghana.
              </p>
              <p className="body-copy mt-4">
                We’re grateful to Adom Kase3 for highlighting our efforts in the
                community. Together, we can make a difference by raising
                awareness and supporting individuals in their health journeys.
              </p>
              <Link
                to="/support"
                className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline"
              >
                To support CSNF and help us continue these life-saving
                activities, Click here
                <HiArrowRight className="shrink-0" />
              </Link>
              <div className="mt-10">
                <VideoFrame src="/vid3.mp4" />
              </div>
            </Reveal>
          </div>

          {/* Jennifer */}
          <div className="mx-auto mt-24 max-w-4xl">
            <Reveal>
              <span className="chip">Patient appeal</span>
              <h3 className="heading-md mt-4">
                <span className="text-brand-600">Jennifer</span> is battling
                rectal cancer and needs our help for treatment expenses.
              </h3>
              <div className="mt-8">
                <VideoFrame src="/vid1.mp4" />
              </div>
              <p className="body-copy mt-8">
                Jennifer is battling rectal cancer and needs our help for
                treatment expenses. Please consider donating to help support her
                fight.
              </p>
              <p className="body-copy mt-4">
                Every contribution counts. Thank you for your kindness.
              </p>
              <p className="mt-4 font-semibold text-ink">
                <Link to="/support" className="hover:text-brand-700">
                  No Amount Is too small! Click below to Donate!!!
                </Link>
              </p>
              <Link to="/support" className="btn-primary mt-8 px-8 py-3.5">
                <FaHeart className="text-xs" />
                Support us
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;
