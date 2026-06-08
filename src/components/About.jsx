import SectionHeader from './SectionHeader'

export default function About() {
  return (
    <section className="s" id="about">
      <SectionHeader
        number="/01"
        title={[
          { text: 'CREATIVE' },
          { text: 'TECHNICAL MINDS', underscore: true },
        ]}
      />

      {/* Each column stagger-reveals independently */}
      <div className="s-body">
        <div className="quote-mark reveal" data-stagger="0">"</div>

        <div className="body-col reveal" data-stagger="1">
          <p>
            <span className="num">①</span>
            ARICT is the internal society of the Information Technology enthusiasts of Rajarata
            University of Sri Lanka. Affiliated with the Faculty of Applied Sciences, we exist to
            uplift knowledge, sharpen skills, and connect our members to the industry beyond Mihintale.
          </p>
          <p>
            <span className="num">②</span>
            We carry out our work within the university and with external partners — running training
            programmes, workshops and meet-ups led by academic and industrial experts in the
            fast-moving ICT field.
          </p>
        </div>

        <div className="body-col reveal" data-stagger="2">
          <p>
            <span className="num">③</span>
            Membership is open to all university undergraduates and academia who share an interest in
            Information &amp; Communication Technology — there is no entrance exam, only curiosity.
          </p>
          <p>
            <span className="num">④</span>
            From beginner workshops to the flagship Advanced Level Seminar that empowers Sri Lankan
            youth with IT literacy, ARICT is built piece by piece, by the people in it.
          </p>
        </div>
      </div>

      <div className="s-footer reveal">
        <span>↳ Society Profile · ARICT Council 2025/26</span>
        <div className="links">
          <a href="#work">What we do →</a>
          <a href="#events">Events →</a>
        </div>
      </div>
    </section>
  )
}
