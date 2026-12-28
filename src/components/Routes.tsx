import { IMAGES } from "../data/images";

export default function Routes() {
  return (
    <>
<section id="routes" className="alt" aria-labelledby="routesHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Popular routes</p>
        <h2 id="routesHeading">Pick your direction</h2>
        <p className="lead">Both ways, every day. Tap a route and the quote form fills itself in for you.</p>
      </div>
      <div className="route-cards">
        <article className="route-card2 reveal">
          <div className="ph"><img src={IMAGES.abuDhabiCorniche} alt="Abu Dhabi Corniche skyline" /><span className="from">From <b>AED 85</b></span></div>
          <div className="body">
            <h3>Dubai → Abu Dhabi</h3>
            <p>Morning commutes, office trips and family visits — picked up from your door in Dubai.</p>
            <div className="meta-row"><span className="pill">90–120 min</span><span className="pill">≈140 km</span><span className="pill amber">Shared &amp; private</span></div>
            <button type="button" className="btn btn-teal" data-route="dubai-abu">Book this route</button>
          </div>
        </article>
        <article className="route-card2 reveal">
          <div className="ph"><img src={IMAGES.dubaiSkyline} alt="Sheikh Zayed Road and Dubai skyline" /><span className="from">From <b>AED 85</b></span></div>
          <div className="body">
            <h3>Abu Dhabi → Dubai</h3>
            <p>Return home the easy way, with drop-off at your exact address anywhere in Dubai.</p>
            <div className="meta-row"><span className="pill">90–120 min</span><span className="pill">≈140 km</span><span className="pill amber">Shared &amp; private</span></div>
            <button type="button" className="btn btn-teal" data-route="abu-dubai">Book this route</button>
          </div>
        </article>
        <article className="route-card2 reveal">
          <div className="ph"><img src={IMAGES.toyotaCamry} alt="Toyota Camry sedan" /><span className="from">Monthly from <b>AED 3,300</b></span></div>
          <div className="body">
            <h3>Monthly commute</h3>
            <p>Same pickup time on your working days, one fixed monthly price, no daily booking stress.</p>
            <div className="meta-row"><span className="pill">Fixed pickup time</span><span className="pill">Lower per-ride cost</span><span className="pill amber">Shared &amp; private</span></div>
            <a className="btn btn-teal" href="#plans">See monthly plans</a>
          </div>
        </article>
      </div>
    </div>
  </section>
    </>
  );
}
