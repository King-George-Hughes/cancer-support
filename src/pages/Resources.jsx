import { useState } from "react";
import { Faq, PageHero } from "../components";
import { faqs, faqs2 } from "../data/data";

const Resources = () => {
  const [faqData, setFaqData] = useState(faqs);
  const [faqData2, setFaqData2] = useState(faqs2);

  const showFaq = (id) => {
    setFaqData((prevState) =>
      prevState.map((data) =>
        data.id === id ? { ...data, show: !data.show } : data
      )
    );
    setFaqData2((prevState) =>
      prevState.map((data) =>
        data.id === id ? { ...data, show: !data.show } : data
      )
    );
  };

  const renderColumn = (items) =>
    items.map(({ id, show, title, message }) => (
      <Faq
        key={id}
        id={id}
        show={show}
        title={title}
        message={message}
        showFaq={showFaq}
      />
    ));

  return (
    <div>
      <PageHero
        eyebrow="Faq"
        title={
          <>
            Get quick <em className="text-brand-300">answers</em> to your
            favourite questions
          </>
        }
      />

      <section className="section">
        <div className="container grid items-start gap-4 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col gap-4">{renderColumn(faqData)}</div>
          <div className="flex flex-col gap-4">{renderColumn(faqData2)}</div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
