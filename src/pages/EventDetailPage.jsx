import { HiArrowLeft } from "react-icons/hi";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";
import {
  FacebookIcon,
  FacebookShareButton,
  TelegramIcon,
  TelegramShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import { MediaThumb } from "../components";
import LightboxImages from "../components/LightboxImages";
import Spinner from "../components/Spinner";
import { useShowEvent } from "../hooks/event-hook";

const EventDetailPage = () => {
  const { showEvent, isShowingEvent } = useShowEvent();

  const currentPageUrl = window.location.href;

  if (isShowingEvent) return <Spinner />;

  return (
    <article className="pb-20">
      <header className="bg-sand-50">
        <div className="container max-w-3xl pb-10 pt-12 md:pt-16">
          <Link
            to="/event"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition hover:text-brand-700"
          >
            <HiArrowLeft /> All events
          </Link>
          <span className="eyebrow mt-8 flex">News & events</span>
          <h1 className="heading-lg mt-4">{showEvent?.title}</h1>
        </div>
      </header>

      {showEvent?.cover_image && (
        <div className="container max-w-4xl">
          <div className="-mt-2 aspect-[16/9] overflow-hidden rounded-3xl bg-sand-100 shadow-lift">
            <MediaThumb src={showEvent.cover_image} alt={showEvent?.title} />
          </div>
        </div>
      )}

      <div className="container max-w-3xl">
        <div className="prose-site mt-10 whitespace-pre-line">
          <ReactMarkdown>{showEvent?.description}</ReactMarkdown>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
          <span className="text-sm font-semibold text-ink-soft">
            Share this post
          </span>
          <FacebookShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={showEvent?.title}
          >
            <FacebookIcon size={36} round={true} />
          </FacebookShareButton>

          <WhatsappShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={showEvent?.title}
          >
            <WhatsappIcon size={36} round={true} />
          </WhatsappShareButton>

          <TelegramShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={showEvent?.title}
          >
            <TelegramIcon size={36} round={true} />
          </TelegramShareButton>
        </div>
      </div>

      <section className="container mt-16">
        <h2 className="heading-md mb-8">Photos & videos</h2>
        <LightboxImages
          images={[showEvent?.cover_image, ...(showEvent?.images ?? [])].filter(
            Boolean
          )}
        />
      </section>
    </article>
  );
};

export default EventDetailPage;
