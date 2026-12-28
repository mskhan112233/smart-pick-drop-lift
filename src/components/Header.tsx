export default function Header() {
  return (
    <>
<a className="skip" href="#quote">Skip to instant quote</a>

<header>
  <div className="wrap header-in">
    <a className="brand" href="#top" aria-label="Smart Pick and Drop Lift — home">
      <span className="brand-mark" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 17h14M6.5 17l1.6-5.2A2 2 0 0 1 10 10.4h4a2 2 0 0 1 1.9 1.4L17.5 17" /><circle cx="7.5" cy="19" r="1.6" fill="#f5a400" stroke="none" /><circle cx="16.5" cy="19" r="1.6" fill="#f5a400" stroke="none" /><path d="M3 7c2.5-1.6 5.5-1.6 8 0s5.5 1.6 8 0" stroke="#f5a400" /></svg>
      </span>
      <span className="brand-name">Smart Pick &amp; Drop Lift<small>Dubai ⇄ Abu Dhabi</small></span>
    </a>
    <nav className="main" aria-label="Main navigation">
      <a href="#routes">Routes</a>
      <a href="#plans">Plans</a>
      <a href="#fleet">Fleet</a>
      <a href="#rates">Prices</a>
      <a href="#areas">Areas</a>
      <a href="#faq">FAQ</a>
      <a href="#contact">Contact</a>
    </nav>
    <div className="header-actions">
      <a className="btn btn-ghost" href="tel:+971554285344">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9z" /></svg>
        Call us
      </a>
      <a className="btn btn-book" href="#quote">Get Quote</a>
    </div>
    <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mobileNav" aria-label="Open menu">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#08383c" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
    </button>
  </div>
  <nav className="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
    <a href="#quote">Get Instant Quote</a>
    <a href="#routes">Routes</a>
    <a href="#plans">Plans</a>
    <a href="#fleet">Fleet</a>
    <a href="#rates">Prices</a>
    <a href="#services">Services</a>
    <a href="#areas">Pickup Areas</a>
    <a href="#faq">FAQ</a>
    <a href="#contact">Contact &amp; Office</a>
    <a className="btn btn-book" href="https://wa.me/971554285344?text=Hello%20Smart%20Pick%20%26%20Drop%20Lift%2C%20I%20need%20a%20car%20lift%20quote." target="_blank" rel="noopener">Book on WhatsApp</a>
    <a className="btn btn-ghost" href="tel:+971554285344">Call +971 55 428 5344</a>
  </nav>
</header>
    </>
  );
}
