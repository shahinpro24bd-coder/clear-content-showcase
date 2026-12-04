import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import buildings from "@/assets/buildings.jpg";
import { company, services } from "@/lib/site";
import { SectionTitle } from "@/components/site/Layout";
import { CtaBanner, Faq, Process, QuoteSection, ServicesGrid, WhoWeServe, WhyUs } from "@/components/site/Sections";
import amcImg from "@/assets/service-amc.jpg";
import maintImg from "@/assets/service-maintenance.jpg";

import { T, Img, useEditable } from "@/lib/editable";
import { AgmHighlights, AgmPeople, AgmUpdates, GlaucomaImpact } from "@/components/site/AgmSections";

const slides = [
  { img: hero1, title: "Free Eye Treatment For Poor & Needy People", text: "Free eye camps, glaucoma screening and a free Friday OPD — because no one should lose their sight for lack of money." },
  { img: hero2, title: "Free Cataract Surgery With Lens", text: "Funded by Dutch-Bangla Bank PLC and done at our partner eye hospitals in Dhaka and Habiganj." },
  { img: hero3, title: "Healthy Eyes For Every School Child", text: "School sight testing, eye health seminars and merit scholarships for a brighter future." },
];

const tabs = [
  { title: "Eye Camps", get img() { return services[0]!.image; }, s: services[0]! },
  { title: "Cataract Surgery", get img() { return services[1]!.image; }, s: services[1]! },
  { title: "Glaucoma Screening", get img() { return services[2]!.image; }, s: services[2]! },
  { title: "Friday OPD", get img() { return services[3]!.image; }, s: services[3]! },
];

const audiences = [
  {
    img: amcImg, icon: "fa-child", title: "School Children", sub: "Sight Testing",
    text: "Vision tests in schools so that no child struggles to see the board.",
  },
  {
    img: buildings, icon: "fa-home", title: "Poor Families", sub: "Dhaka & Villages",
    text: "Free check-ups and medicine for families who cannot afford an eye doctor.",
  },
  {
    img: maintImg, icon: "fa-clinic-medical", title: "OPD Patients", sub: "Every Friday",
    text: "Free outpatient eye care at Bhuter Goli, Kalabagan, 9 AM to 12 PM.",
  },
  {
    img: about1, icon: "fa-user", title: "Elderly People", sub: "Cataract & Glaucoma",
    text: "Free cataract surgery with lens and glaucoma screening for older people.",
  },
];


export function HomeContent() {
  const { edit, get, pick } = useEditable();
  const [i, setI] = useState(0);
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (edit) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [edit]);
  const s = slides[i]!;
  const cur = tabs[tab]!;
  return (
    <>
      {/* Hero */}
      <section className="hero">
        {slides.map((sl, n) => (
          <img key={n} className={`hero-bg ${n === i ? "is-active" : ""}`} src={get(`home.hero.${n}.img`, sl.img)} alt="" loading="eager" decoding="async" width={1920} height={1088} />
        ))}
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="row">
            <div className="col-lg-11 col-xl-9" key={i}>
              <span className="hero-kicker animated fadeInDown"><T k="home.hero.kicker" d="Dristy Unnayan Sangstha (DUS) · Dhaka" /></span>
              <h1 className="hero-title text-white animated fadeInUp"><T k={`home.hero.${i}.title`} d={s.title} /></h1>
              <p className="hero-text animated fadeInUp"><T k={`home.hero.${i}.text`} d={s.text} /></p>
              <div className="d-flex flex-wrap gap-3 animated fadeInUp">
                <Link to="/contact" className="btn btn-primary py-3 px-5"><T k="home.hero.btn1" d="Get Free Treatment" line /></Link>
                <Link to="/contact" className="btn hero-btn-outline py-3 px-5"><T k="home.hero.btn2" d="Contact Us" line /></Link>
                <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="btn hero-btn-wa py-3 px-4" aria-label="Chat on WhatsApp">
                  <i className="fab fa-whatsapp fs-5 me-2"></i><T k="home.hero.btn3" d="WhatsApp" line />
                </a>
              </div>
            </div>
          </div>
        </div>
        {edit && (
          <button type="button" className="cms-hero-pick" onClick={() => pick(`home.hero.${i}.img`)}><i className="fa fa-image me-2"></i>Change slide {i + 1} background</button>
        )}
        <div className="hero-nav">
          <div className="container d-flex align-items-center justify-content-between">
            <div className="d-flex gap-4">
              {slides.map((sl, n) => (
                <button key={n} type="button" onClick={() => setI(n)} className={`hero-step ${n === i ? "is-active" : ""}`}>
                  <span>0{n + 1}</span>
                  <small className="d-none d-md-block"><T k={`home.hero.${n}.step`} d={["Eye Camps", "Surgery", "Schools"][n]!} line /></small>
                </button>
              ))}
            </div>
            <div className="d-flex gap-2">
              <button type="button" className="hero-arrow" aria-label="Previous" onClick={() => setI((i + slides.length - 1) % slides.length)}><i className="fa fa-arrow-left"></i></button>
              <button type="button" className="hero-arrow" aria-label="Next" onClick={() => setI((i + 1) % slides.length)}><i className="fa fa-arrow-right"></i></button>
            </div>
          </div>
        </div>
      </section>
      <div className="pb-5"></div>


      {/* About */}
      <div className="band py-5 ab-section">
        <div className="ab-gridbg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <div className="ab-media">
                <span className="ab-frame" aria-hidden="true" />
                <span className="why-tick why-tick-tl" aria-hidden="true" />
                <span className="why-tick why-tick-tr" aria-hidden="true" />
                <Img k="home.about.img1" d={about1} className="ab-img-main" alt="Eye doctor examining a patient" />
                <Img k="home.about.img2" d={about2} className="ab-img-sub" alt="Patients after free cataract surgery" />
                <div className="ab-badge">
                  <span className="ab-badge-num"><T k="home.about.badgeNum" d="6" line /></span>
                  <span className="ab-badge-text"><small><T k="home.about.badge1" d="Core" line /></small><strong><T k="home.about.badge2" d="Free Services" line /></strong></span>
                </div>
                <span className="ab-vert" aria-hidden="true">DUS · Unite For Sight</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="why-kicker"><span><T k="home.about.kicker" d="About Us" line /></span></div>
              <h1 className="display-5 mb-3"><T k="home.about.title" d="Unite For Sight — Free Eye Care Since 2011" /></h1>
              <p className="ab-lead mb-4"><T k="home.about.lead" d="Dristy Unnayan Sangstha (DUS) Dhaka is a registered non-profit (Reg. No. Dha-08926, 28-07-2011) giving free eye treatment to poor and needy people in Bangladesh." /></p>
              <p className="ab-text mb-4"><T k="home.about.text" d="Led by Prof. Dr. Md Shaheen Reza Chowdhury of Dhaka National Medical College, our doctors and members run eye camps, a weekly free OPD, cataract surgery and awareness programmes." /></p>
              <div className="row g-3 mb-4">
                {[
                  { icon: "fa-campground", text: "Free Eye Camps" },
                  { icon: "fa-eye", text: "Free Cataract Surgery" },
                  { icon: "fa-search", text: "Glaucoma Screening" },
                  { icon: "fa-school", text: "School Sight Testing" },
                ].map((f, fi) => (
                  <div key={f.text} className="col-sm-6">
                    <div className="ab-check"><i className={`fa ${f.icon}`}></i><span><T k={`home.about.f${fi}`} d={f.text} /></span></div>
                  </div>
                ))}
              </div>
              <div className="d-flex flex-wrap gap-3">
                <Link className="btn btn-primary py-3 px-5" to="/services"><T k="home.about.btn1" d="Discover Our Services" line /></Link>
                <Link className="ab-btn-ghost btn py-3 px-4" to="/about"><T k="home.about.btn2" d="More About Us" line /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ServicesGrid />
      <WhyUs />

      {/* Project tabs */}
      <div className="band project py-5">
        <div className="container">
          <SectionTitle k="home.proj" kicker="Our Activities" title="Real Work. Restored Sight." />
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="nav nav-pills d-flex justify-content-between w-100 h-100 me-4">
                {tabs.map((t, n) => (
                  <button key={t.title} type="button" onClick={() => setTab(n)}
                    className={`nav-link w-100 d-flex align-items-center text-start p-4 ${n < 3 ? "mb-4" : "mb-0"} ${tab === n ? "active" : ""}`}>
                    <h3 className="m-0">0{n + 1}. <T k={`home.proj.tab${n}`} d={t.title} line /></h3>
                  </button>
                ))}
              </div>
            </div>
            <div className="col-lg-8">
              <div className="row g-4">
                <div className="col-md-6" style={{ minHeight: 350 }}>
                  <div className="position-relative h-100">
                    <Img k={`services.${tab}.image`} d={cur.img} className="position-absolute img-fluid w-100 h-100" style={{ objectFit: "cover" }} alt={cur.title} />
                  </div>
                </div>
                <div className="col-md-6">
                  <h1 className="mb-3"><T k={`services.${tab}.title`} d={cur.s.title} /></h1>
                  <p className="mb-4"><T k={`services.${tab}.summary`} d={cur.s.summary} /></p>
                  {cur.s.items.slice(0, 3).map((it, j) => (
                    <p key={j}><i className="fa fa-check text-primary me-3"></i><T k={`services.${tab}.items.${j}`} d={it} /></p>
                  ))}
                  <Link to="/projects" className="btn btn-primary py-3 px-5 mt-3"><T k="home.proj.btn" d="View Our Activities" line /></Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Who we serve */}
      <WhoWeServe audiences={audiences} />


      <GlaucomaImpact />
      <AgmHighlights />
      <AgmPeople />
      <AgmUpdates />
      <Process />
      <CtaBanner k="home.cta" title="Free Cataract Surgery With Lens" text="Supported by Dutch-Bangla Bank PLC. Bring your NID copy, one passport-size photo and two mobile numbers to apply." button="Apply For Free Surgery" />
      <QuoteSection />
      <Faq />
    </>
  );
}
