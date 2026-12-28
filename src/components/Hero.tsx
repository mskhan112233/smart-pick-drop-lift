import { IMAGES } from "../data/images";

export default function Hero() {
  return (
    <>
<div className="hero">
    <div className="aurora" aria-hidden="true"><span></span><span></span><span></span></div>
    <div className="hero-glow" aria-hidden="true"></div>
    <div className="wrap hero-grid">
      <div>
        <span className="eyebrow"><span className="dot" aria-hidden="true"></span> Door-to-door rides, both directions, every day</span>
        <h1>Dubai to Abu Dhabi <span className="hl">Car Lift</span></h1>
        <p className="hero-sub">A comfortable shared seat or the whole car to yourself — picked up from your door and dropped at your exact destination. <strong>No bus changes. No long waits.</strong></p>
        <div className="price-line">
          <span className="price-chip">Shared rides from <span>AED 85</span></span>
          <span className="price-note">Price confirmed before you ride</span>
        </div>
        <div className="hero-ctas">
          <a className="btn btn-amber" href="#quote">
            Get Instant Quote
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
          <a className="btn btn-book" href="https://wa.me/971554285344?text=Hello%20Smart%20Pick%20%26%20Drop%20Lift%2C%20I%20need%20a%20car%20lift%20quote." target="_blank" rel="noopener">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.82 9.82 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41" /></svg>
            Book on WhatsApp
          </a>
        </div>
        <ul className="trust-points">
          <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> Door-to-door pickup</li>
          <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> Shared &amp; private</li>
          <li><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg> Daily, weekly &amp; monthly</li>
        </ul>
        <div className="hero-stats" aria-label="Key numbers">
          <div className="hero-stat"><b><span className="unit">AED</span> <span>85</span></b><span>shared rides from</span></div>
          <div className="hero-stat"><b><span>140</span> <span className="unit">km</span></b><span>Dubai ⇄ Abu Dhabi</span></div>
          <div className="hero-stat"><b><span data-count="13">13</span></b><span>vehicles, sedan to bus</span></div>
          <div className="hero-stat"><b><span data-count="21">21</span></b><span>pickup areas listed</span></div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo">
          <img src={IMAGES.dubaiSkyline} alt="Sheikh Zayed Road in Dubai with the city skyline" width="1200" height="800" fetchPriority="high" />
        </div>
        <span className="hero-badge">From AED 85</span>
        <div className="float-chip fc1" aria-hidden="true"><span className="fc-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg></span><span>Door-to-door<small>Home, office or hotel</small></span></div>
        <div className="float-chip fc2" aria-hidden="true"><span className="fc-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.4 3.2-5 6.5-5s5.9 1.6 6.5 5" /><circle cx="17.5" cy="9" r="2.8" /></svg></span><span>Shared &amp; Private<small>Daily · Weekly · Monthly</small></span></div>
        <div className="float-chip fc3" aria-hidden="true"><span className="fc-ic"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V6a2 2 0 0 1 2-2h9l5 5v10" /><path d="M4 19h16M8 19v-6h5v6" /></svg></span><span>140 km route<small>About 90–120 minutes</small></span></div>
        <div className="route-card" aria-label="Route summary">
          <div className="route-line"><span className="route-city">Dubai</span><span className="route-track" aria-hidden="true"><span className="endpoint start"></span><span className="car-dot"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2b1b00" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 16h14M6.5 16l1.5-4.6A2 2 0 0 1 9.9 10h4.2a2 2 0 0 1 1.9 1.4L17.5 16" /><circle cx="7.6" cy="18.4" r="1.5" fill="#2b1b00" stroke="none" /><circle cx="16.4" cy="18.4" r="1.5" fill="#2b1b00" stroke="none" /></svg></span><span className="endpoint end"></span></span><span className="route-city">Abu Dhabi</span></div>
          <div className="route-meta">
            <span><b>140 km</b> approx.</span>
            <span><b>90–120 min</b> drive</span>
            <span><b>Both ways</b> daily</span>
          </div>
        </div>
      </div>
    </div>
  </div>
<div className="trust-strip">
    <div className="wrap trust-grid">
      <div className="trust-item">
        <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 11.5 2 2 4-4.5" /></svg></span>
        <div><h3>Professional drivers</h3><p>Careful drivers who know both cities well.</p></div>
      </div>
      <div className="trust-item">
        <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg></span>
        <div><h3>Pickup time agreed first</h3><p>Your pickup time and place are confirmed before the ride.</p></div>
      </div>
      <div className="trust-item">
        <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7H4a2 2 0 0 1-2-2V4h18v3zM2 7v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H4" /><path d="M16 13.5h.01" strokeWidth="3" /></svg></span>
        <div><h3>Clear, honest pricing</h3><p>The final price is confirmed before you commit.</p></div>
      </div>
      <div className="trust-item">
        <span className="icon-badge"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z" /></svg></span>
        <div><h3>Easy WhatsApp booking</h3><p>Send your locations. We confirm the car and final price.</p></div>
      </div>
    </div>
  </div>
    </>
  );
}
