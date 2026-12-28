export default function Plans() {
  return (
    <>
<section id="plans" aria-labelledby="plansHeading">
    <div className="wrap">
      <div className="section-head reveal">
        <p className="kicker">Plans</p>
        <h2 id="plansHeading">A plan for every routine</h2>
        <p className="lead">One trip today, or the same ride every working day. Choose how often you travel.</p>
      </div>
      <div className="plan-tabs reveal" role="tablist" aria-label="Plan length">
        <button type="button" role="tab" aria-selected="true" data-plan-tab="daily">Daily</button>
        <button type="button" role="tab" aria-selected="false" data-plan-tab="weekly">Weekly</button>
        <button type="button" role="tab" aria-selected="false" data-plan-tab="monthly">Monthly</button>
      </div>
      <div className="plan-grid" id="planGrid"></div>
      <div className="plan-panel-note" id="planNote" role="status"></div>
    </div>
  </section>
    </>
  );
}
