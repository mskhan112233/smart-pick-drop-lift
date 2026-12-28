export default function Contact() {
  return (
    <>
<section id="contact" aria-labelledby="contactHeading">
    <div className="wrap contact-shell">
      <div className="contact-main reveal">
        <p className="kicker" style={{color: "var(--amber)"}}>Ready when you are</p>
        <h2 id="contactHeading">Your next ride is one message away</h2>
        <p className="lead">Send your pickup, drop-off, date and time. We confirm the vehicle and final price on chat.</p>
        <div className="contact-actions">
          <a className="btn btn-book" href="https://wa.me/971554285344?text=Hello%20Smart%20Pick%20%26%20Drop%20Lift%2C%20I%20need%20a%20car%20lift%20quote." target="_blank" rel="noopener">Book on WhatsApp</a>
          <a className="btn btn-outline-light" href="tel:+971554285344">Call +971 55 428 5344</a>
          <a className="btn btn-amber" href="#quote">Get Instant Quote</a>
        </div>
      </div>
      <div className="contact-card reveal">
        <div className="contact-row">
          <span className="icon-badge"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" /></svg></span>
          <div><h3>Office</h3><p>Smart Pick &amp; Drop Lift<br />Office 1005, Warsan Towers, Barsha Heights (TECOM), Dubai, United Arab Emirates</p></div>
        </div>
        <div className="contact-row">
          <span className="icon-badge"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg></span>
          <div><h3>Phone &amp; WhatsApp</h3><p><a href="tel:+971554285344">+971 55 428 5344</a></p></div>
        </div>
        <div className="contact-row">
          <span className="icon-badge"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg></span>
          <div><h3>Email</h3><p><a href="mailto:bookings@smartpickanddroplift.com">bookings@smartpickanddroplift.com</a></p></div>
        </div>
        <div className="contact-row">
          <span className="icon-badge"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg></span>
          <div><h3>Booking hours</h3><p>Message or call to check availability for early airport runs and late returns.</p></div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
