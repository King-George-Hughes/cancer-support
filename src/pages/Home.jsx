import { FaHeart } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import removeMarkdown from "remove-markdown";
import { giving_tuesday, volunteer } from "../assets";
import Spinner from "../components/Spinner";
import { brief } from "../data/data";
import { useEvents } from "../hooks/event-hook";
import {
  Card,
  Layout,
  MediaThumb,
  Reveal,
  SectionHeading,
} from "./../components";

const PAYPAL_URL = "https://www.paypal.com/biz/fund?id=B7HXR6LVB49V8";

const Home = () => {
  const { events, isLoading } = useEvents();
  const news = events?.data?.slice(0, 6) ?? [];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src={giving_tuesday}
          alt="Cancer support community"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_30%] lg:object-center"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/60 to-transparent" />

        <div className="container grid min-h-[620px] items-center gap-12 py-20 lg:min-h-[720px] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
                Giving Tuesday campaign is live
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="heading-xl mt-6 text-white lg:text-7xl">
                Small acts,
                <br />
                <span className="italic text-brand-300">big impact.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
                Join the movement to save lives and bring hope to persons
                affected by cancer. Your support creates ripples of change.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link to="/giving-tuesday" className="btn-primary px-7 py-3.5">
                  🎗️ Giving Tuesday
                  <HiArrowRight />
                </Link>
                <a
                  href={PAYPAL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost-light px-7 py-3.5"
                >
                  <FaHeart className="text-brand-300" />
                  Donate now
                </a>
              </div>
            </Reveal>
          </div>

          <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <Reveal delay={0.3}>
              <div className="w-full max-w-sm rounded-4xl border border-white/20 bg-white/10 p-8 text-white backdrop-blur-xl">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-2xl">
                  🎗️
                </div>
                <p className="mt-6 font-display text-2xl font-semibold text-white">
                  Special Giving Tuesday
                </p>
                <p className="mt-3 leading-relaxed text-white/80">
                  Every gift helps provide treatment, medication and essential
                  care for someone fighting cancer.
                </p>
                <Link
                  to="/giving-tuesday"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-200 hover:text-white"
                >
                  See ways to give <HiArrowRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section bg-sand-50">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={
                <>
                  We <em className="text-brand-600">care</em> and{" "}
                  <em className="text-brand-600">support</em>.
                </>
              }
              subtitle="We are an NGO committed to supporting persons affected by cancer, throughout their journey."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {brief.map(({ id, title, subtitle, image }, index) => (
              <Card
                key={id}
                title={title}
                subtitle={subtitle}
                image={image}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recent news */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Recent reports"
              title="Latest news & events"
            />
            <Link to="/event" className="btn-outline self-start md:self-auto">
              View all events <HiArrowRight />
            </Link>
          </div>

          {isLoading ? (
            <Spinner />
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {news.map((item, index) => (
                <Reveal key={item.id} delay={(index % 3) * 0.08}>
                  <Link
                    to={`/event/${item.slug}`}
                    className="card card-hover group flex h-full flex-col overflow-hidden"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-sand-100">
                      <MediaThumb
                        src={item.cover_image}
                        alt={item.title}
                        className="transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-xl font-semibold leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="mt-3 flex-1 text-ink-soft line-clamp-3">
                        {removeMarkdown(item.description ?? "")}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                        Read more
                        <HiArrowRight className="transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Volunteer CTA */}
      <section className="relative isolate overflow-hidden">
        <img
          src={volunteer}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-900/90 via-ink/80 to-ocean-900/80" />
        <div className="container flex min-h-[460px] flex-col items-center justify-center py-24 text-center lg:min-h-[560px]">
          <Reveal>
            <span className="eyebrow text-brand-300">We are here to stop cancer</span>
            <h2 className="heading-xl mx-auto mt-5 max-w-3xl text-white">
              Join us as we <em className="text-brand-300">support</em> our own
              battle for freedom.
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/support" className="btn-light px-7 py-3.5">
                <FaHeart className="text-xs" /> Support us
              </Link>
              <Link to="/get_involved" className="btn-ghost-light px-7 py-3.5">
                Get involved
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
