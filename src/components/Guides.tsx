import { IMAGES } from "../data/images";

export default function Guides() {
  return (
    <>
<section className="soft" aria-labelledby="guidesHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Guides</p>
        <h2 id="guidesHeading">Travel smarter between the emirates</h2>
        <p className="lead">Short, practical reads before your first ride. Tap a guide to open it.</p>
      </div>
      <div className="guides-grid">
        <article className="guide reveal">
          <div className="ph"><img src={IMAGES.dubaiSkyline} alt="Sheikh Zayed Road in Dubai" /></div>
          <div className="body">
            <div className="meta"><span className="pill">Booking</span><span className="pill amber">3 min read</span></div>
            <h3>How to book a car lift in 2 minutes</h3>
            <p>The exact details to send so your price and vehicle are confirmed without back-and-forth.</p>
            <button type="button" className="btn btn-ghost" data-guide="booking">Read guide</button>
          </div>
        </article>
        <article className="guide reveal">
          <div className="ph"><img src={IMAGES.abuDhabiCorniche} alt="Abu Dhabi Corniche" /></div>
          <div className="body">
            <div className="meta"><span className="pill">Prices</span><span className="pill amber">4 min read</span></div>
            <h3>Shared vs private: which saves you more?</h3>
            <p>A simple comparison for solo riders, couples, families and daily commuters.</p>
            <button type="button" className="btn btn-ghost" data-guide="shared">Read guide</button>
          </div>
        </article>
        <article className="guide reveal">
          <div className="ph"><img src={IMAGES.toyotaHiace} alt="Toyota Hiace van exterior" /></div>
          <div className="body">
            <div className="meta"><span className="pill">Groups</span><span className="pill amber">3 min read</span></div>
            <h3>Choosing the right vehicle for your group</h3>
            <p>Seats, luggage space and comfort — how to pick between sedan, SUV, van and bus.</p>
            <button type="button" className="btn btn-ghost" data-guide="vehicle">Read guide</button>
          </div>
        </article>
      </div>
    </div>
  </section>
    </>
  );
}
