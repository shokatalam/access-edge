import GoogleReviews from "./GoogleReviews";

export default function Reviews() {
  return (
    <section className="reviews">
      <div className="container">
        <div className="section-title">
          <h2>What Our Customers Say</h2>
          <p className="section-desc">
            Real reviews from real customers across Atlanta. See why homeowners
            trust Access Edge Garage Door.
          </p>
        </div>
        <GoogleReviews />
      </div>
    </section>
  );
}
