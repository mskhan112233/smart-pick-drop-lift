export default function Faq() {
  return (
    <>
<section id="faq" aria-labelledby="faqHeading">
    <div className="wrap">
      <div className="section-head center reveal">
        <p className="kicker">Questions</p>
        <h2 id="faqHeading">Everything riders ask us</h2>
        <p className="lead">Tap a question to open the answer.</p>
      </div>
      <div className="faq-list" id="faqList"></div>
    </div>
  </section>
    </>
  );
}
