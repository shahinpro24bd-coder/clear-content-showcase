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
const screenings = [
  { yr: "2014", place: "BCS", days: 1, ex: 10, dx: 0, sus: 0 },
  { yr: "2015", place: "SSM", days: 9, ex: 885, dx: 22, sus: 30, prize: "2nd Prize" },
  { yr: "2015", place: "DN", days: 3, ex: 165, dx: 3, sus: 7 },
  { yr: "2015", place: "BAR", days: 1, ex: 305, dx: 6, sus: 20 },
  { yr: "2015", place: "JPBF", days: 6, ex: 180, dx: 4, sus: 10 },
  { yr: "2016", place: "SSM", days: 4, ex: 350, dx: 7, sus: 17 },
  { yr: "2016", place: "DN", days: 1, ex: 65, dx: 7, sus: 5 },
  { yr: "2017", place: "SSM", days: 4, ex: 285, dx: 5, sus: 26, prize: "1st Prize" },
  { yr: "2017", place: "DN", days: 1, ex: 50, dx: 5, sus: 5 },
  { yr: "2018", place: "IMP", days: 1, ex: 159, dx: 4, sus: 17 },
  { yr: "2018", place: "SSM", days: 5, ex: 305, dx: 5, sus: 13 },
  { yr: "2018", place: "UM", days: 3, ex: 315, dx: 7, sus: 20 },
  { yr: "2018", place: "DN", days: 2, ex: 50, dx: 1, sus: 5 },
  { yr: "2019", place: "CA Bhaban", days: 1, ex: 65, dx: 1, sus: 3 },
  { yr: "2019", place: "DNMC", days: 2, ex: 80, dx: 2, sus: 6 },
  { yr: "2019", place: "ICMAB", days: 1, ex: 45, dx: 0, sus: 3 },
];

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
        <div className="table-responsive">
          <table className="table table-bordered table-striped text-center mb-0">
            <thead className="table-primary">
              <tr><th>Year</th><th>Place</th><th>Days</th><th>Examined</th><th>Diagnosed</th><th>Suspects</th><th>Award</th></tr>
            </thead>
            <tbody>
              {screenings.map((r, n) => (
                <tr key={n}><td>{r.yr}</td><td>{r.place}</td><td>{r.days}</td><td>{r.ex}</td><td>{r.dx}</td><td>{r.sus}</td><td>{r.prize ?? "—"}</td></tr>
              ))}
            </tbody>
            <tfoot><tr className="fw-bold"><td colSpan={2}>Total</td><td>46</td><td>3,316</td><td>80</td><td>187</td><td></td></tr></tfoot>
          </table>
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
  return (
    <div className="band py-5">
      <div className="container">
        <SectionTitle k="home.agm" kicker="Annual General Meeting 2020" title="Honouring The People Behind Our Work" />
        <div className="row g-4 align-items-center mb-5">
          <div className="col-lg-6">
            <img src={stage.url} alt="DUS leaders on stage at the annual general meeting" className="img-fluid w-100" loading="lazy" style={{ objectFit: "cover", aspectRatio: "16 / 10" }} />
          </div>
          <div className="col-lg-6">
            <p className="mb-4">At our Annual General Meeting, DUS honoured doctors, members and well-wishers with crests and certificates (Gunijon Sommanona) for their service to free eye care.</p>
            <div className="d-flex gap-4 align-items-center">
              <img src={book.url} alt="Cover of the book Alor Pothe 7 Bochor" loading="lazy" style={{ width: 140, height: "auto" }} />
              <div>
                <h4 className="mb-2">“Alor Pothe 7 Bochor”</h4>
                <p className="mb-0">Our souvenir book marking seven years of Dristy Unnayan Sangstha (DUS), Dhaka — Reg. Dhaka-08926, 28-07-2011.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="row g-3">
          {gallery.map((g) => (
            <div key={g.img} className="col-6 col-md-4">
              <img src={g.img} alt={g.alt} className="img-fluid w-100" loading="lazy" style={{ objectFit: "cover", aspectRatio: "3 / 2" }} />
            </div>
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
