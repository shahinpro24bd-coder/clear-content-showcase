import { SectionTitle } from "@/components/site/Layout";
import award1 from "@/assets/agm-award-1.jpg.asset.json";
import award2 from "@/assets/agm-award-2.jpg.asset.json";
import award3 from "@/assets/agm-award-3.jpg.asset.json";
import award4 from "@/assets/agm-award-4.jpg.asset.json";
import award5 from "@/assets/agm-award-5.jpg.asset.json";
import stage from "@/assets/agm-stage.jpg.asset.json";
import speech from "@/assets/agm-speech.jpg.asset.json";
import book from "@/assets/alor-pothe-book.jpg.asset.json";

// Figures from the DUS AGM-2020 presentation.
const stats = [
  { num: "46", label: "Screening Days", icon: "fa-calendar-check" },
  { num: "3,316", label: "People Examined", icon: "fa-users" },
  { num: "80", label: "Glaucoma Diagnosed", icon: "fa-eye" },
  { num: "187", label: "Glaucoma Suspects", icon: "fa-search" },
];

export function GlaucomaImpact() {
  return (
    <div className="band py-5">
      <div className="container">
        <SectionTitle k="home.glau" kicker="Glaucoma Screening 2014 – 2019" title="Catching The Silent Thief Of Sight" />
        <div className="row g-4 mb-5">
          {stats.map((s) => (
            <div key={s.label} className="col-6 col-lg-3">
              <div className="bg-light text-center p-4 h-100">
                <i className={`fa ${s.icon} fa-2x text-primary mb-3`}></i>
                <h2 className="mb-1">{s.num}</h2>
                <p className="mb-0">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="small text-muted mt-3 mb-0">Our glaucoma screening programme won 2nd prize (2015) and 1st prize (2017).</p>
      </div>
    </div>
  );
}

const gallery = [
  { img: award1.url, alt: "Guest receiving an honour crest at the DUS AGM" },
  { img: award2.url, alt: "Honour crest presented on stage" },
  { img: award3.url, alt: "Handshake while presenting an honour crest" },
  { img: award4.url, alt: "Woman member receiving an honour crest" },
  { img: award5.url, alt: "Young member receiving an honour certificate" },
  { img: speech.url, alt: "Speaker addressing the AGM from the podium" },
];

export function AgmHighlights() {
  const [big, ...rest] = gallery;
  return (
    <div className="agm-band py-5">
      <span className="agm-glow" aria-hidden="true" />
      <div className="container position-relative py-4">
        <div className="row g-5 align-items-center mb-5">
          <div className="col-lg-6">
            <div className="agm-hero-media">
              <span className="agm-frame" aria-hidden="true" />
              <img src={stage.url} alt="DUS leaders on stage at the annual general meeting" loading="lazy" />
              <div className="agm-year"><strong>2020</strong><span>Annual General Meeting</span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <h4 className="agm-kicker">Gunijon Sommanona</h4>
            <h2 className="agm-title">Honouring The People Behind Our Work</h2>
            <p className="agm-lead">At our Annual General Meeting, DUS honoured doctors, members and well-wishers with crests and certificates for their service to free eye care.</p>
            <div className="row g-3 mb-4">
              {[{ n: "2011", t: "Registered" }, { n: "3,316", t: "Eyes screened" }, { n: "3rd", t: "Scholarship year" }].map((x) => (
                <div key={x.t} className="col-4"><div className="agm-stat"><strong>{x.n}</strong><span>{x.t}</span></div></div>
              ))}
            </div>
            <div className="agm-book">
              <img src={book.url} alt="Cover of the book Alor Pothe 7 Bochor" loading="lazy" />
              <div>
                <small>Souvenir Book</small>
                <h5>“Alor Pothe 7 Bochor”</h5>
                <p className="mb-0">Seven years of Dristy Unnayan Sangstha (DUS), Dhaka — Reg. Dhaka-08926, 28-07-2011.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="agm-swipe-hint"><i className="fa fa-hand-point-right"></i>Swipe to see more photos</div>
        <div className="agm-mosaic">
          {big && (
            <figure className="agm-tile agm-tile-big"><img src={big.img} alt={big.alt} loading="lazy" /><figcaption><i className="fa fa-award me-2"></i>{big.alt}</figcaption></figure>
          )}
          {rest.map((g) => (
            <figure key={g.img} className="agm-tile"><img src={g.img} alt={g.alt} loading="lazy" /><figcaption><i className="fa fa-award me-2"></i>{g.alt}</figcaption></figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AgmUpdates() {
  const cards = [
    {
      icon: "fa-virus", title: "Corona (COVID-19) Effects",
      points: ["All bulk surgery stopped from 15 March 2020.", "Friday OPD paused for 3 weeks only.", "Restarted in June 2020 — emergency cases only, on payment."],
    },
    {
      icon: "fa-graduation-cap", title: "Medical Scholarship",
      points: ["Scholarship programme now in its 3rd year.", "Payments made up to June 2021."],
    },
    {
      icon: "fa-user-md", title: "Seminar — 12 July 2019",
      points: ["Eye health seminar with Bodiul Islam and SM Ataur Rahman."],
    },
  ];
  return (
    <div className="band py-5">
      <div className="container">
        <SectionTitle k="home.upd" kicker="Updates From AGM 2020" title="Where We Stand Today" />
        <div className="row g-4">
          {cards.map((c) => (
            <div key={c.title} className="col-md-6 col-lg-4">
              <div className="bg-light p-4 h-100">
                <i className={`fa ${c.icon} fa-2x text-primary mb-3`}></i>
                <h4 className="mb-3">{c.title}</h4>
                {c.points.map((p) => (<p key={p} className="mb-2"><i className="fa fa-check text-primary me-2"></i>{p}</p>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
