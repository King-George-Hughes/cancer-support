import { HiArrowLeft } from "react-icons/hi";
import { Link, useParams } from "react-router-dom";
import {
  FacebookIcon,
  FacebookShareButton,
  TelegramIcon,
  TelegramShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
import LightboxImages from "../components/LightboxImages";
import { survivorsData } from "../data/data";

const highlightKeywords = [
  "Zelle",
  "Cashapp",
  "Momo",
  "donate",
  "Donate",
  "God bless us all",
];

const CancerSurvivorDetail = () => {
  const { recent_id, recent_title } = useParams();
  const recentArr = survivorsData.find(
    (data) => data.id === +recent_id && data.title === recent_title
  );
  const { title, gallery, message } = recentArr;

  const currentPageUrl = window.location.href;

  return (
    <article className="pb-20">
      <header className="bg-sand-50">
        <div className="container max-w-3xl pb-10 pt-12 md:pt-16">
          <Link
            to="/survivor"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition hover:text-brand-700"
          >
            <HiArrowLeft /> Cancer Survivors Month
          </Link>
          <span className="eyebrow mt-8 flex">Survivor stories</span>
          <h1 className="heading-lg mt-4">{title}</h1>
        </div>
      </header>

      <div className="container max-w-3xl">
        <div className="mt-10 space-y-5 text-lg leading-relaxed">
          {message.map((msg, index) => {
            const highlighted = highlightKeywords.some((k) => msg.includes(k));

            return highlighted ? (
              <p
                key={index}
                className="rounded-2xl border-l-4 border-brand-500 bg-brand-50 px-5 py-4 font-semibold text-ink"
              >
                {msg}
              </p>
            ) : (
              <p key={index} className="text-ink-soft">
                {msg}
              </p>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-6">
          <span className="text-sm font-semibold text-ink-soft">
            Share this post
          </span>
          <FacebookShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={title}
          >
            <FacebookIcon size={36} round={true} />
          </FacebookShareButton>

          <WhatsappShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={title}
          >
            <WhatsappIcon size={36} round={true} />
          </WhatsappShareButton>

          <TelegramShareButton
            url={currentPageUrl}
            quote="Please share this post"
            hashtag={title}
          >
            <TelegramIcon size={36} round={true} />
          </TelegramShareButton>
        </div>
      </div>

      <section className="container mt-16">
        <h2 className="heading-md mb-8">Photos</h2>
        <LightboxImages images={gallery} />
      </section>
    </article>
  );
};

export default CancerSurvivorDetail;
