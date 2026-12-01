import PropTypes from "prop-types";
import { isVideo, resolveMediaUrl } from "../utils/media";

/** Renders an image or a muted looping video, filling its parent. */
const MediaThumb = ({ src: rawSrc, alt = "", className = "" }) => {
  const src = resolveMediaUrl(rawSrc);

  if (!src) {
    return <div className={`h-full w-full bg-sand-100 ${className}`} />;
  }

  return isVideo(src) ? (
    <video
      src={src}
      autoPlay
      muted
      loop
      playsInline
      className={`h-full w-full object-cover ${className}`}
    />
  ) : (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`h-full w-full object-cover ${className}`}
    />
  );
};

MediaThumb.propTypes = {
  src: PropTypes.string,
  alt: PropTypes.string,
  className: PropTypes.string,
};

export default MediaThumb;
