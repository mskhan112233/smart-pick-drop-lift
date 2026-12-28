export default function Rates() {
  return (
    <>
<section id="rates" aria-labelledby="ratesHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Prices</p>
        <h2 id="ratesHeading">Clear, honest pricing</h2>
        <p className="lead">Published rates in AED. Your final price depends on pickup, drop-off, time and vehicle — and is always confirmed before you ride.</p>
      </div>
      <div className="rates-grid">
        <div className="rate reveal"><h3>Shared — one-way</h3><p className="per">Per passenger</p><div className="amount"><span className="aed">AED</span> 85–100</div></div>
        <div className="rate reveal"><h3>Shared — round trip</h3><p className="per">Per passenger, return same day</p><div className="amount"><span className="aed">AED</span> 200–220</div></div>
        <div className="rate reveal"><h3>Private — one-way</h3><p className="per">Whole car, your timing</p><div className="amount"><span className="aed">AED</span> 180–200</div></div>
        <div className="rate reveal"><h3>Private — round trip</h3><p className="per">Whole car, return included</p><div className="amount"><span className="aed">AED</span> 350–370</div></div>
        <div className="rate reveal"><h3>Monthly — shared</h3><p className="per">Fixed pickup on working days</p><div className="amount"><span className="aed">AED</span> 3,300–3,500</div></div>
        <div className="rate reveal"><h3>Monthly — private</h3><p className="per">Your own car and schedule</p><div className="amount"><span className="aed">AED</span> 6,000–6,300</div></div>
      </div>
      <p className="rates-note reveal">Weekly plan pricing depends on your days and route — <a href="https://wa.me/971554285344?text=Hello%2C%20please%20share%20the%20weekly%20car%20lift%20price%20for%20my%20route." target="_blank" rel="noopener" style={{color: "var(--emerald-dark)", fontWeight: "900"}}>ask for the weekly price on WhatsApp</a>.</p>
    </div>
  </section>
    </>
  );
}
