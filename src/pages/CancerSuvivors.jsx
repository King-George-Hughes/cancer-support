import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import { Reveal, SectionHeading } from "../components";
import { sliderDataForCancerMonth, survivorsData } from "../data/data";

const sliderBtn =
  "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-ink shadow-soft backdrop-blur transition hover:bg-white";

const CancerSurvivors = () => {
  const slide = sliderDataForCancerMonth;
  const [index, setIndex] = useState(0);

  const prevSlide = (e) => {
    e.preventDefault();
    setIndex(index - 1);
  };
  const nextSlide = (e) => {
    e.preventDefault();
    setIndex(index + 1);
  };

  useEffect(() => {
    const lastIndex = slide.length - 1;
    if (index < 0) setIndex(lastIndex);
    if (index > lastIndex) setIndex(0);
  }, [index, slide]);

  useEffect(() => {
    let slider = setInterval(() => {
      setIndex(index + 1);
    }, 5000);
    return () => {
      clearInterval(slider);
    };
  }, [index]);

  return (
    <div>
      {/* Slider hero */}
      <section className="relative h-[380px] w-full overflow-hidden bg-ink md:h-[480px] lg:h-[600px]">
        {slide.map((data, personIndex) => {
          const { id, image } = data;

          let position = "-translate-x-full opacity-0";
          if (personIndex === index) {
            position = "translate-x-0 opacity-100";
          }
          if (
            personIndex === index - 1 ||
            (index === 0 && personIndex === slide.length - 1)
          ) {
            position = "translate-x-full opacity-0";
          }

          return (
            <article
              className={`${position} absolute inset-0 transition duration-700`}
              key={id}
            >
              <img src={image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </article>
          );
        })}

        <button
          className={`${sliderBtn} left-4 md:left-8`}
          onClick={prevSlide}
          aria-label="Previous slide"
        >
          <HiArrowLeft size={20} />
        </button>
        <button
          className={`${sliderBtn} right-4 md:right-8`}
          onClick={nextSlide}
          aria-label="Next slide"
        >
          <HiArrowRight size={20} />
        </button>

        <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2">
          {slide.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="section bg-sand-50">
        <div className="container max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow">June in Ghana</span>
            <h1 className="heading-lg mt-4">
              <em className="text-brand-600">
                Celebrate National Cancer Survivors
              </em>{" "}
              Month with us this June in Ghana!
            </h1>

            <p className="lead mt-6">
              Join us in honoring those who have triumphed over cancer and
              supporting those still fighting. Our planned activities for
              Ghana&apos;s inaugural Cancer Survivors Month includes a health
              walk, cancer awareness talk in secondary schools, a Zoom session
              where survivors share their stories, free health screening, and a
              GALA.
            </p>
            <p className="body-copy mt-4">
              Your financial support will help us introduce and sustain this
              important initiative, educating the nation on cancer prevention,
              management, and survivorship.
            </p>
            <Link to="/support" className="btn-primary mt-10 px-7 py-3.5">
              <FaHeart className="text-xs" /> Click here to donate
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Stories */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Recent Reports"
            title={
              <>
                Cancer <em className="text-brand-600">Survivors</em> Month
              </>
            }
            align="center"
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {survivorsData.map((news, i) => (
              <Reveal key={news.id} delay={(i % 3) * 0.08} className="h-full">
                <Link
                  to={`/survivor/${news.id}/${news.title}`}
                  className="card card-hover group flex h-full flex-col overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-sand-100">
                    <img
                      src={news.image}
                      alt={news.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold leading-snug line-clamp-2">
                      {news.title}
                    </h3>
                    <p className="mt-3 flex-1 text-ink-soft line-clamp-3">
                      {news.message[0].substring(0, 140)}....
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
        </div>
      </section>
    </div>
  );
};

export default CancerSurvivors;
