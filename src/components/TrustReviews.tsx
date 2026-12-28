export default function TrustReviews() {
  return (
    <>
<section className="alt" aria-labelledby="trustHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Why riders choose us</p>
        <h2 id="trustHeading">Comfort in every detail</h2>
        <p className="lead">Comfortable cars, professional drivers and a price you know before the journey starts.</p>
      </div>
      <div className="promise-grid">
        <div className="promise reveal">
          <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9l-4.6 1.4L12 15l-1.9-4.6L5.5 9l4.6-1.4z" /><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" /></svg></span>
          <h3>Comfortable, air-conditioned cars</h3><p>Choose a sedan, SUV, van or bus with the seats and luggage space your trip needs.</p>
        </div>
        <div className="promise reveal">
          <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></svg></span>
          <h3>Professional drivers</h3><p>Every vehicle comes with a professional driver for your Dubai–Abu Dhabi journey.</p>
        </div>
        <div className="promise reveal">
          <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg></span>
          <h3>Price known before you ride</h3><p>Your final price is confirmed on WhatsApp before you commit to the journey.</p>
        </div>
      </div>
      <div className="sample-note reveal">Prototype note: the three cards below show the review layout only. Replace them with verified customer reviews (with dates and source) before launch.</div>
      <div className="reviews-grid">
        <article className="review reveal"><div className="stars" aria-label="Sample 5 star layout">★★★★★</div><p>“Sample review layout — a short, real customer quote will appear here with the rider’s area and trip type.”</p><div className="who">Customer name</div><div className="where">Area · Shared ride · Date</div></article>
        <article className="review reveal"><div className="stars" aria-label="Sample 5 star layout">★★★★★</div><p>“Sample review layout — monthly commuters can be featured here once their verified reviews are collected.”</p><div className="who">Customer name</div><div className="where">Area · Monthly plan · Date</div></article>
        <article className="review reveal"><div className="stars" aria-label="Sample 5 star layout">★★★★★</div><p>“Sample review layout — family and airport trips can be featured here with the vehicle used.”</p><div className="who">Customer name</div><div className="where">Area · Private ride · Date</div></article>
      </div>
    </div>
  </section>
    </>
  );
}
