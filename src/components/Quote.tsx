export default function Quote() {
  return (
    <>
<section id="quote" aria-labelledby="quoteHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Instant quote</p>
        <h2 id="quoteHeading">See your price in under a minute</h2>
        <p className="lead">Choose your route and ride type. You will see an estimated price right away — then send everything to WhatsApp in one tap.</p>
      </div>
      <div className="quote-shell">
        <form className="card quote-form reveal" id="quoteForm" noValidate>
          <div className="form-title"><span className="step-num" aria-hidden="true">1</span><h3>Your trip details</h3></div>
          <p className="form-help">All fields with a price effect are marked clearly. Nothing is sent until you tap the WhatsApp button.</p>
          <div className="error-box" id="errorBox" role="alert"></div>

          <fieldset className="field">
            <legend>Which direction?</legend>
            <div className="seg" role="radiogroup" aria-label="Direction">
              <span><input type="radio" name="direction" id="dirDA" defaultValue="dubai-abu" defaultChecked /><label htmlFor="dirDA">Dubai → Abu Dhabi</label></span>
              <span><input type="radio" name="direction" id="dirAD" defaultValue="abu-dubai" /><label htmlFor="dirAD">Abu Dhabi → Dubai</label></span>
            </div>
          </fieldset>

          <div className="grid-2-swap">
            <div className="field" style={{margin: "0"}}>
              <label htmlFor="pickup">Pickup area</label>
              <select id="pickup" required></select>
            </div>
            <button type="button" className="swap-btn" id="swapBtn" aria-label="Swap direction">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" /></svg>
            </button>
            <div className="field" style={{margin: "0"}}>
              <label htmlFor="dropoff">Drop-off area</label>
              <select id="dropoff" required></select>
            </div>
          </div>
          <p className="hint" style={{margin: "10px 0 20px"}}>Exact home, office or hotel address is shared on WhatsApp after booking.</p>

          <div className="grid-2">
            <fieldset className="field">
              <legend>Ride type</legend>
              <div className="seg">
                <span><input type="radio" name="rideType" id="rideShared" defaultValue="shared" defaultChecked /><label htmlFor="rideShared"><span>Shared<small>Best price, per seat</small></span></label></span>
                <span><input type="radio" name="rideType" id="ridePrivate" defaultValue="private" /><label htmlFor="ridePrivate"><span>Private<small>Whole car, your time</small></span></label></span>
              </div>
            </fieldset>
            <fieldset className="field">
              <legend>Trip</legend>
              <div className="seg">
                <span><input type="radio" name="tripType" id="tripOne" defaultValue="oneway" defaultChecked /><label htmlFor="tripOne">One-way</label></span>
                <span><input type="radio" name="tripType" id="tripRound" defaultValue="round" /><label htmlFor="tripRound">Round trip</label></span>
              </div>
            </fieldset>
          </div>

          <div className="grid-2">
            <div className="field">
              <label id="passLabel">Passengers</label>
              <div className="stepper" role="group" aria-labelledby="passLabel">
                <button type="button" id="passMinus" aria-label="One fewer passenger">−</button>
                <output id="passOut" aria-live="polite">1</output>
                <button type="button" id="passPlus" aria-label="One more passenger">+</button>
              </div>
              <p className="hint" id="passHint">Shared price is per passenger.</p>
            </div>
            <div className="field">
              <label id="bagLabel">Large bags</label>
              <div className="stepper" role="group" aria-labelledby="bagLabel">
                <button type="button" id="bagMinus" aria-label="One fewer bag">−</button>
                <output id="bagOut" aria-live="polite">1</output>
                <button type="button" id="bagPlus" aria-label="One more bag">+</button>
              </div>
              <p className="hint">Tell us early so we send the right car size.</p>
            </div>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="tripDate">Travel date</label>
              <input type="date" id="tripDate" required />
            </div>
            <div className="field">
              <label htmlFor="tripTime">Pickup time</label>
              <input type="time" id="tripTime" required />
            </div>
          </div>

          <div className="field" style={{marginBottom: "6px"}}>
            <label htmlFor="vehiclePref">Vehicle preference <span style={{color: "var(--muted)", fontWeight: "700"}}>(optional)</span></label>
            <select id="vehiclePref">
              <option value="">No preference — best available</option>
            </select>
            <p className="hint">Larger and luxury vehicles are priced and confirmed on WhatsApp.</p>
          </div>
        </form>

        <aside className="estimate reveal" aria-labelledby="estHeading" aria-live="polite">
          <h3 id="estHeading">Your estimated price</h3>
          <p className="sub">Based on the published rates. Final price is confirmed on WhatsApp.</p>
          <div className="est-route" id="estRoute">Dubai Marina → Abu Dhabi City</div>
          <div className="est-price-label">Estimated total</div>
          <div className="est-price"><span className="aed">AED</span> <span id="estPrice">85–100</span></div>
          <div className="est-unit" id="estUnit">for 1 passenger, one-way</div>
          <ul className="est-notes" id="estNotes"></ul>
          <a className="btn btn-book" id="waQuoteBtn" href="#" target="_blank" rel="noopener">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.82 9.82 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.47-8.41" /></svg>
            Send this quote to WhatsApp
          </a>
          <button type="button" className="btn btn-outline-light" id="copyBtn">Copy trip summary</button>
          <p className="est-fine">This opens WhatsApp with your details ready. You review and press send yourself.</p>
        </aside>
      </div>
    </div>
  </section>
    </>
  );
}
