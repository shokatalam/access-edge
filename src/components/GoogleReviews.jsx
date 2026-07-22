import { useEffect } from "react";

const ELFSIGHT_APP_ID = "f89c3645-d111-4672-bbb1-d20a8702d3b7";

export default function GoogleReviews({ title, subtitle }) {
  useEffect(() => {
    if (!document.querySelector('script[src*="elfsightcdn.com/platform.js"]')) {
      const script = document.createElement("script");
      script.src = "https://elfsightcdn.com/platform.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="section google-reviews-section">
      <div className="container">
        {(title || subtitle) && (
          <div className="section-title">
            {title && <h2>{title}</h2>}
            {subtitle && <p className="section-desc">{subtitle}</p>}
          </div>
        )}
        <div
          className={`elfsight-app-${ELFSIGHT_APP_ID}`}
          data-elfsight-app-lazy
          style={{ minHeight: 400 }}
        />
      </div>
    </section>
  );
}
