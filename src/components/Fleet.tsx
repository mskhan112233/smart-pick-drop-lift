import { IMAGES } from "../data/images";

export default function Fleet() {
  return (
    <>
<section id="fleet" className="alt" aria-labelledby="fleetHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Our fleet</p>
        <h2 id="fleetHeading">Choose the right vehicle</h2>
        <p className="lead">From an everyday sedan to a 51-seater bus. Filter by size, then tap a vehicle to add it to your quote.</p>
      </div>
      <div className="fleet-feature reveal">
        <figure><img src={IMAGES.toyotaCamry} alt="Toyota Camry sedan exterior" /><figcaption>Sedans — daily comfort</figcaption></figure>
        <figure><img src={IMAGES.landCruiser} alt="Toyota Land Cruiser SUV exterior" /><figcaption>SUVs — space for family</figcaption></figure>
        <figure><img src={IMAGES.mercedesVClass} alt="Mercedes-Benz V-Class van exterior" /><figcaption>Vans — groups &amp; luggage</figcaption></figure>
      </div>
      <div className="fleet-filters reveal" role="group" aria-label="Filter vehicles by type">
        <button type="button" data-filter="all" aria-pressed="true">All vehicles</button>
        <button type="button" data-filter="Sedan" aria-pressed="false">Sedan</button>
        <button type="button" data-filter="Luxury" aria-pressed="false">Luxury</button>
        <button type="button" data-filter="SUV" aria-pressed="false">SUV</button>
        <button type="button" data-filter="Van" aria-pressed="false">Van</button>
        <button type="button" data-filter="Bus" aria-pressed="false">Bus</button>
      </div>
      <p className="fleet-count" id="fleetCount" role="status"></p>
      <div className="fleet-grid" id="fleetGrid"></div>
    </div>
  </section>
    </>
  );
}
