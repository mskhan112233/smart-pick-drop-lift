export default function Areas() {
  return (
    <>
<section id="areas" aria-labelledby="areasHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Pickup areas</p>
        <h2 id="areasHeading">Find your area</h2>
        <p className="lead">Search or tap your area — we will put it into the quote form for you.</p>
      </div>
      <div className="area-search reveal">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.8-3.8" /></svg>
        <input type="search" id="areaSearch" aria-label="Search pickup areas" placeholder="Search areas — try “Marina” or “Yas”" autoComplete="off" />
      </div>
      <div className="area-groups">
        <div className="area-group reveal">
          <h3><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0e5f63" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg> Dubai areas</h3>
          <p className="sub">Tap to set as your pickup or drop-off</p>
          <div className="chips" data-area-city="dubai"></div>
        </div>
        <div className="area-group reveal">
          <h3><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0e5f63" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg> Abu Dhabi areas</h3>
          <p className="sub">Tap to set as your pickup or drop-off</p>
          <div className="chips" data-area-city="abudhabi"></div>
        </div>
      </div>
      <div className="area-empty" id="areaEmpty" role="status">No area matches that search. Your area may still be covered — send your location on WhatsApp and we will confirm straight away.</div>
    </div>
  </section>
    </>
  );
}
