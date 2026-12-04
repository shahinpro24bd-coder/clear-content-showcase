import { useEffect, useState } from "react";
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

function AgmSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = gallery.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);
  const [sx, setSx] = useState<number | null>(null);
  return (
    <div className="agm-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="agm-slider-head">
        <div><span className="agm-kicker">Moments Of Honour</span><h3>Gunijon Sommanona Gallery</h3></div>
        <div className="agm-count"><strong>{String(i + 1).padStart(2, "0")}</strong>/{String(n).padStart(2, "0")}</div>
      </div>
      <div className="agm-stage"
        onTouchStart={(e) => setSx(e.touches[0]!.clientX)}
        onTouchEnd={(e) => { if (sx === null) return; const dx = e.changedTouches[0]!.clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); setSx(null); }}>
        <div className="agm-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {gallery.map((g, k) => (
            <figure key={g.img} className={`agm-slide ${k === i ? "is-active" : ""}`}>
              <img src={g.img} alt={g.alt} loading="lazy" />
              <figcaption><i className="fa fa-award me-2"></i>{g.alt}</figcaption>
            </figure>
          ))}
        </div>
        <button type="button" className="agm-arrow agm-prev" aria-label="Previous photo" onClick={() => go(-1)}><i className="fa fa-arrow-left"></i></button>
        <button type="button" className="agm-arrow agm-next" aria-label="Next photo" onClick={() => go(1)}><i className="fa fa-arrow-right"></i></button>
        <span className="agm-progress" key={`${i}-${paused}`} style={{ animationPlayState: paused ? "paused" : "running" }} />
      </div>
      <div className="agm-thumbs">
        {gallery.map((g, k) => (
          <button key={g.img} type="button" aria-label={`Show photo ${k + 1}`} className={`agm-thumb ${k === i ? "is-active" : ""}`} onClick={() => setI(k)}>
            <img src={g.img} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function AgmHighlights() {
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
        <AgmSlider />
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
