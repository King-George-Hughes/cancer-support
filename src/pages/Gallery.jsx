import { Helmet } from "react-helmet-async";
import { gallery } from "../assets";
import { Card_5, PageHero, SectionHeading } from "../components";
import { galleryData } from "../data/data";

const currentUrl = window.location.href;

const Gallery = () => {
  return (
    <div>
      <Helmet>
        <title>Gallery</title>
        <meta
          name="description"
          content="Gallery of Cancer Support Network Foundation."
        />
        <link rel="canonical" href={currentUrl} />
      </Helmet>

      <PageHero eyebrow="Gallery" title="Event Gallery" image={gallery} />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Gallery"
            title={
              <>
                Check out <em className="text-brand-600">some</em> of our works
              </>
            }
            align="center"
          />

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {galleryData.map(({ id, title, image }, index) => (
              <Card_5 key={id} id={id} title={title} image={image} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
