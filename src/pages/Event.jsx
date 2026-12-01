import { Helmet } from "react-helmet-async";
import { FaPencilAlt, FaPlus } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { IoMdLogOut } from "react-icons/io";
import { Link } from "react-router-dom";
import removeMarkdown from "remove-markdown";
import { home_banner_bg } from "../assets";
import { MediaThumb, PageHero, Reveal, SectionHeading } from "../components";
import AuthComponent from "../components/AuthComponent";
import DeleteEventComponent from "../components/DeleteEventComponent";
import Paginate from "../components/Paginate";
import Spinner from "../components/Spinner";
import { useLogout } from "../hooks/auth-hook";
import { useEvents } from "../hooks/event-hook";

const currentUrl = window.location.href;

const Event = () => {
  const { events, isLoading } = useEvents();
  const { logoutMutation, isLoggingOut } = useLogout();

  return (
    <div>
      <Helmet>
        <title>Events</title>
        <meta
          name="description"
          content="Showcase our news and events, Latest news and events are posted here."
        />
        <link rel="canonical" href={currentUrl} />
      </Helmet>

      <PageHero eyebrow="News & events" title="All Event" image={home_banner_bg} />

      <section className="section">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Recent Events"
              title={
                <>
                  Here are <em className="text-brand-600">Up-coming,</em>{" "}
                  Present, & Past events
                </>
              }
            />

            {/* Admin controls */}
            <AuthComponent>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  disabled={isLoggingOut}
                  className="btn-primary px-5 py-2.5"
                  to="/event/create"
                >
                  <FaPlus className="text-xs" /> Add Event
                </Link>

                <button
                  onClick={() => logoutMutation()}
                  disabled={isLoggingOut}
                  className="btn-outline px-5 py-2.5"
                >
                  <IoMdLogOut /> Logout
                  {isLoggingOut && <Spinner size="sm" color="text-brand-600" />}
                </button>
              </div>
            </AuthComponent>
          </div>

          {isLoading ? (
            <Spinner />
          ) : (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {events?.data?.map((news, index) => (
                <Reveal key={news.id} delay={(index % 3) * 0.08} className="h-full">
                  <div className="card card-hover group relative flex h-full flex-col overflow-hidden">
                    <Link
                      to={`/event/${news.slug}`}
                      className="flex flex-1 flex-col"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-sand-100">
                        <MediaThumb
                          src={news.cover_image}
                          alt={news.title}
                          className="transition duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-xl font-semibold leading-snug line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="mt-3 flex-1 text-ink-soft line-clamp-3">
                          {removeMarkdown(news.description ?? "")}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                          Read more
                          <HiArrowRight className="transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>

                    <AuthComponent>
                      <div className="flex items-center justify-between gap-3 border-t border-ink/5 bg-sand-50 px-6 py-3">
                        <Link
                          to={`/event/${news.slug}/edit`}
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-ocean-700 transition hover:bg-ocean-50"
                        >
                          <FaPencilAlt className="text-xs" /> Edit
                        </Link>

                        <DeleteEventComponent slug={news.slug} />
                      </div>
                    </AuthComponent>
                  </div>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-12">
            <Paginate
              count={events?.meta?.total}
              perPage={events?.meta?.per_page}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Event;
