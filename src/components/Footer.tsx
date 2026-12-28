export default function Footer() {
  return (
    <>
<footer>
  <div className="wrap">
    <div className="footer-grid">
      <div>
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17h14M6.5 17l1.6-5.2A2 2 0 0 1 10 10.4h4a2 2 0 0 1 1.9 1.4L17.5 17" /><circle cx="7.5" cy="19" r="1.6" fill="#f5a400" stroke="none" /><circle cx="16.5" cy="19" r="1.6" fill="#f5a400" stroke="none" /><path d="M3 7c2.5-1.6 5.5-1.6 8 0s5.5 1.6 8 0" stroke="#f5a400" /></svg></span>
          <span className="brand-name">Smart Pick &amp; Drop Lift<small>Dubai ⇄ Abu Dhabi</small></span>
        </a>
        <p>Door-to-door shared and private car lift between Dubai and Abu Dhabi, with daily, weekly and monthly plans.</p>
      </div>
      <div>
        <h3>Explore</h3>
        <ul className="footer-links">
          <li><a href="#quote">Instant Quote</a></li>
          <li><a href="#routes">Routes</a></li>
          <li><a href="#plans">Plans</a></li>
          <li><a href="#fleet">Fleet</a></li>
          <li><a href="#rates">Prices</a></li>
        </ul>
      </div>
      <div>
        <h3>Company</h3>
        <ul className="footer-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#areas">Pickup Areas</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#contact">Contact &amp; Office</a></li>
        </ul>
      </div>
      <div>
        <h3>Policies</h3>
        <ul className="footer-links">
          <li><button type="button" data-policy="terms">Terms of Service</button></li>
          <li><button type="button" data-policy="privacy">Privacy Policy</button></li>
          <li><button type="button" data-policy="refund">Refund Policy</button></li>
          <li><button type="button" data-policy="payment">Payment Policy</button></li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <span>© <span id="year"></span> Smart Pick &amp; Drop Lift · Barsha Heights (TECOM), Dubai</span>
      <span>Prototype for design approval — final policies to be confirmed before launch.</span>
    </div>
  </div>
</footer>

<div className="sticky-bar" aria-label="Quick booking actions">
  <a className="btn btn-amber" href="#quote">Get Quote</a>
  <a className="btn btn-book" href="https://wa.me/971554285344?text=Hello%20Smart%20Pick%20%26%20Drop%20Lift%2C%20I%20need%20a%20car%20lift%20quote." target="_blank" rel="noopener">WhatsApp</a>
</div>

<div className="toast" id="toast" role="status" aria-live="polite"></div>

<dialog id="infoDialog" aria-labelledby="dialogTitle">
  <div className="dialog-in">
    <button type="button" className="dialog-close" id="dialogClose" aria-label="Close">×</button>
    <h3 id="dialogTitle"></h3>
    <div id="dialogBody"></div>
    <a className="btn btn-book" href="#quote" id="dialogCta">Get Instant Quote</a>
  </div>
</dialog>
    </>
  );
}
