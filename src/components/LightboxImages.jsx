import PropTypes from "prop-types";
import LightGallery from "lightgallery/react";
import { resolveMediaUrl } from "../utils/media";

// import styles
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import "lightgallery/css/lg-video.css";

// import plugins
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import lgAutoplay from "lightgallery/plugins/autoplay";
import lgVideo from "lightgallery/plugins/video";

const LightboxImages = ({ images }) => {
  return (
    <LightGallery
      speed={500}
      plugins={[lgThumbnail, lgZoom, lgVideo, lgAutoplay]}
      elementClassNames="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 lg:gap-6"
      pager={false}
      thumbnail={true}
      autoplayFirstVideo={false}
    >
      {images?.map((rawImage, index) => {
        const image = resolveMediaUrl(rawImage);
        const isVideo = /\.(mp4|mov|avi|wmv|webm)$/i.test(image);

        return (
          <a
            key={index}
            href={image}
            className="group mb-4 block break-inside-avoid overflow-hidden rounded-2xl bg-sand-100 shadow-soft lg:mb-6"
            data-lg-size={!isVideo ? "1600-1067" : undefined}
            {...(isVideo && {
              "data-lg-video": JSON.stringify({
                source: [
                  {
                    src: image,
                    type: "video/mp4",
                  },
                ],
                attributes: {
                  preload: false,
                  controls: true,
                  autoplay: true,
                },
              }),
            })}
          >
            {isVideo ? (
              <video
                src={image}
                muted
                controls
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                loading="lazy"
                className="w-full transition duration-500 group-hover:scale-[1.03]"
                src={image}
                alt={`Gallery Item ${index + 1}`}
              />
            )}
          </a>
        );
      })}
    </LightGallery>
  );
};

LightboxImages.propTypes = {
  images: PropTypes.arrayOf(PropTypes.string),
};

export default LightboxImages;
