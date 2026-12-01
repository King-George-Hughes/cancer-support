import { HiArrowLeft } from "react-icons/hi";
import { Link, useParams } from "react-router-dom";
import LightboxImages from "../components/LightboxImages";
import { galleryData } from "../data/data";

const GalleryImages = () => {
  const { gallery_id, gallery_title } = useParams();
  const galleryArr = galleryData.find(
    (data) => data.id === +gallery_id && data.title === gallery_title
  );
  const { gallery } = galleryArr;

  return (
    <div className="pb-20">
      <header className="bg-sand-50">
        <div className="container pb-10 pt-12 md:pt-16">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition hover:text-brand-700"
          >
            <HiArrowLeft /> Back to gallery
          </Link>
          <span className="eyebrow mt-8 flex">Gallery</span>
          <h1 className="heading-lg mt-4 max-w-3xl">{gallery_title}</h1>
        </div>
      </header>

      <div className="container mt-10">
        <LightboxImages images={gallery} />
      </div>
    </div>
  );
};

export default GalleryImages;
