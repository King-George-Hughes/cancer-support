import PropTypes from "prop-types";

/**
 * Standard interior-page header: full-bleed photo with a brand-tinted
 * gradient, eyebrow, serif title and an optional supporting line.
 */
const PageHero = ({ eyebrow, title, subtitle, image, children, align = "left" }) => {
  const centered = align === "center";

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-brand-900/40" />

      <div
        className={`container flex min-h-[320px] flex-col justify-end pb-14 pt-20 md:min-h-[400px] md:pb-20 lg:pt-28 ${
          centered ? "items-center text-center" : ""
        }`}
      >
        {eyebrow && (
          <span className="eyebrow text-brand-300">{eyebrow}</span>
        )}
        <h1 className="heading-xl mt-4 max-w-3xl text-white">{title}</h1>
        {subtitle && (
          <p
            className={`mt-5 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl ${
              centered ? "mx-auto" : ""
            }`}
          >
            {subtitle}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
};

PageHero.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.node.isRequired,
  subtitle: PropTypes.node,
  image: PropTypes.string,
  children: PropTypes.node,
  align: PropTypes.oneOf(["left", "center"]),
};

export default PageHero;
