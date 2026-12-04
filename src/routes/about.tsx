import { createFileRoute, Link } from "@tanstack/react-router";
import hero1 from "@/assets/hero-1.webp";
import about1 from "@/assets/about-1.webp";
import about2 from "@/assets/about-2.webp";
import buildings from "@/assets/buildings.webp";
import hvacImg from "@/assets/service-hvac.webp";
import elecImg from "@/assets/service-electrical.webp";
import plumbImg from "@/assets/service-plumbing.webp";
import { PageHeader } from "@/components/site/Layout";
import { services } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "Learn about Dristy Unnayan Sangstha (DUS), a registered non-profit in Dhaka giving free eye treatment to poor people since 2011." },
      { property: "og:title", content: "About Dristy Unnayan Sangstha (DUS)" },
      { property: "og:description", content: "Unite For Sight — free eye care for the poor in Bangladesh." },
    ],
  }),
  component: About,
});

const pillars = [
  { letter: "T", word: "Treatment", img: hvacImg, text: "Free eye camps and a free Friday OPD where poor patients are examined and treated.", items: ["Eye camps", "Friday OPD", "Medicine"] },
  { letter: "S", word: "Surgery", img: elecImg, text: "Free cataract operations with lens at partner eye hospitals, funded by Dutch-Bangla Bank.", items: ["Cataract", "Lens (IOL)", "Follow-up"] },
  { letter: "A", word: "Awareness", img: plumbImg, text: "Glaucoma screening, school sight testing and eye health seminars to prevent blindness.", items: ["Glaucoma", "Schools", "Seminars"] },
];

const approach = [
  { icon: "fa-comments", title: "Reach Out", text: "We go to villages, schools and slums to find people who need eye care." },
  { icon: "fa-search", title: "Examine", text: "Eye doctors check every patient and find the right treatment." },
  { icon: "fa-file-signature", title: "Register", text: "Patients for surgery bring NID, a photo and mobile numbers to register." },
  { icon: "fa-tools", title: "Treat For Free", text: "Medicine, spectacles or surgery are given free to needy patients." },
  { icon: "fa-handshake", title: "Follow Up", text: "We check patients again and keep records of every case." },
];

const clients = ["Abdul Wadud Chowdhury", "Sabbir Ahmed Khan", "Prof. Dr. Md Shaheen Reza Chowdhury", "Mahida Chowdhury", "Jahid Hasan Chowdhury", "S M Ataur Rahman (Late)", "Dr Abdul Salek", "Nazmul Hasan Chowdhury", "Nurun Nabi Chowdhury (Late)", "Sajeda Nazneen Bhuiyan", "Arifa Chowdhury", "Md Sulaiman", "Md Kamal Anwar", "Mohd Shahab Uddin", "Shakawat Hossain Piplo", "Dr Sohel Reza Chowdhury", "Abu Tahar Shantu", "Azizul Haque", "Manowar Jahan", "Mohd Nurul Alam", "Dr Md Nazmul Haq Kollol", "Dr Fatima Akter Ruby", "Dr Md Afzal Mahfuzullah", "Dr Saud Al Faysal", "Mir Rasal Hossain", "Jaydeep Kumer Deb", "Kamrul Hasan Babu", "Ziaur Rahman Zia", "Dr Mahmuda Akter", "Dr Sanjida Tanjin Khan", "Dr Intesar Alam", "Dr Kh Asraful Munim", "Md Mojibur Rahman", "Dr Intesar Faruque", "Afrida Nawar Jaman", "Chy Albab Kadir"];

const values = [
  { icon: "fa-heart", title: "Compassion", text: "Treat every poor patient with care and respect." },
  { icon: "fa-balance-scale", title: "Honesty", text: "Use every donation openly and only for patients." },
  { icon: "fa-user-md", title: "Medical Quality", text: "Treatment by qualified eye doctors and trusted hospitals." },
  { icon: "fa-users", title: "Unity", text: "Doctors, members and partners working together — Unite For Sight." },
  { icon: "fa-chart-line", title: "Reach More People", text: "Every year we try to restore sight to more people." },
];

function About() {
  return (
    <>
      <PageHeader title="About Us" crumb="About" image={hero1} />
      <div className="band py-5 ab-section">
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab-media">
                <span className="ab-frame" aria-hidden="true" />
                <span className="why-tick why-tick-tl" aria-hidden="true" />
                <span className="why-tick why-tick-tr" aria-hidden="true" />
                <img className="ab-img-main" src={about1} alt="Eye doctor examining a patient" />
                <img className="ab-img-sub" src={about2} alt="Patients after free cataract surgery" />
                <span className="ab-vert" aria-hidden="true">DUS · Dhaka · Bangladesh</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="why-kicker"><span>About DUS</span></div>
              <h1 className="display-5 mb-3">Unite For Sight — Free Eye Care For Those Who Need It Most</h1>
              <p className="ab-lead mb-4">Dristy Unnayan Sangstha (DUS) Dhaka is a non-profit eye care organisation, registered on 28-07-2011 (Reg. No. Dha-08926), based at Kalabagan, Dhaka.</p>
              <p className="ab-text mb-3">Founded and led by Prof. Dr. Md Shaheen Reza Chowdhury, Associate Professor (Eye), Dhaka National Medical College, DUS gives free eye treatment to poor and needy people.</p>
              <p className="ab-text mb-4">We run free eye camps, the weekly Anwar Hossain Free Friday OPD, free cataract surgery with Dutch-Bangla Bank PLC, glaucoma screening, school sight testing, eye seminars and merit scholarships.</p>
              <Link className="btn btn-primary py-3 px-5" to="/contact">Contact Us</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="abx-marquee" aria-hidden="true">
        <div className="abx-marquee-track">
          {[...services, ...services].map((sv, i) => (
            <span key={i}><i className={`fa ${sv.icon}`}></i>{sv.title}</span>
          ))}
        </div>
      </div>

      <section className="abx-mv">
        <div className="container">
          <div className="abx-mv-grid">
            <div className="abx-mv-card abx-mv-card--dark">
              <span className="abx-mv-word" aria-hidden="true">Mission</span>
              <span className="abx-mv-icon"><i className="fa fa-bullseye"></i></span>
              <span className="ind-kicker">What drives us</span>
              <h2>Our Mission</h2>
              <p>To give free, quality eye treatment to poor and needy people, so that no one loses their sight for lack of money.</p>
            </div>
            <div className="abx-mv-img">
              <img src={buildings} alt="DUS eye clinic in Kalabagan, Dhaka" />
              <span className="abx-mv-tag">Kalabagan · Dhaka</span>
            </div>
            <div className="abx-mv-card">
              <span className="abx-mv-word" aria-hidden="true">Vision</span>
              <span className="abx-mv-icon"><i className="fa fa-eye"></i></span>
              <span className="ind-kicker">Where we're going</span>
              <h2>Our Vision</h2>
              <p>A Bangladesh free from avoidable blindness, where every person can get eye care when they need it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="abx-pillars">
        <div className="container">
          <div className="abx-head">
            <span className="ind-kicker">What We Do</span>
            <h2 className="sd-title text-white">Three Ways. <em>One Mission.</em></h2>
          </div>
          <div className="abx-pillar-grid">
            {pillars.map((pl) => (
              <div key={pl.letter} className="abx-pillar">
                <img src={pl.img} alt={pl.word} />
                <span className="abx-pillar-shade" aria-hidden="true" />
                <span className="abx-pillar-letter">{pl.letter}</span>
                <div className="abx-pillar-body">
                  <h3>{pl.word}</h3>
                  <p>{pl.text}</p>
                  <div className="abx-pillar-tags">{pl.items.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="abx-values">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="abx-sticky">
                <span className="ind-kicker">Core Values</span>
                <h2 className="sd-title">What Guides Our Work</h2>
                <p>Five values shape how we serve every patient who comes to us.</p>
                <span className="abx-values-big" aria-hidden="true">05</span>
              </div>
            </div>
            <div className="col-lg-8">
              {values.map((v, i) => (
                <div key={v.title} className="abx-value">
                  <span className="abx-value-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="abx-value-icon"><i className={`fa ${v.icon}`}></i></span>
                  <div><h3>{v.title}</h3><p className="mb-0">{v.text}</p></div>
                  <i className="fa fa-arrow-right abx-value-arrow"></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="abx-approach">
        <div className="container">
          <div className="abx-head text-center mx-auto">
            <span className="ind-kicker">Our Approach</span>
            <h2 className="sd-title">How We Help Patients</h2>
          </div>
          <div className="abx-path">
            {approach.map((a, i) => (
              <div key={a.title} className="abx-step">
                <span className="abx-step-dot"><i className={`fa ${a.icon}`}></i></span>
                <span className="abx-step-num">Step {String(i + 1).padStart(2, "0")}</span>
                <h3>{a.title}</h3>
                <p className="mb-0">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="abx-clients">
        <div className="container">
          <div className="abx-clients-box">
            <div>
              <span className="ind-kicker">Our Members</span>
              <h2 className="sd-title mb-0">Doctors, engineers and well-wishers united for sight</h2>
            </div>
            <div className="abx-chips">
              {clients.map((c) => <span key={c}><i className="fa fa-check"></i>{c}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="abx-commit" style={{ backgroundImage: `url(${about2})` }}>
        <div className="container">
          <div className="abx-commit-inner">
            <i className="fa fa-quote-left abx-quote"></i>
            <span className="ind-kicker">Our Commitment</span>
            <p className="abx-commit-text">Many poor people go blind only because they cannot pay for treatment. We are committed to bringing free eye care to them — today, and for years to come.</p>
            <div className="d-flex flex-wrap gap-2 justify-content-center">
              <Link className="btn btn-primary py-3 px-5" to="/contact">Contact Us</Link>
              <Link className="btn ft-ghost py-3 px-5" to="/services">Explore Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
