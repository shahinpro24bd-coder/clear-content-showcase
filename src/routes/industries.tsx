import { createFileRoute, Link } from "@tanstack/react-router";
import buildings from "@/assets/buildings.webp";
import imgRes from "@/assets/about-1.webp";
import imgCom from "@/assets/hero-2.webp";
import imgFit from "@/assets/about-2.webp";
import imgFm from "@/assets/service-maintenance.webp";
import imgMc from "@/assets/hero-3.webp";
import { PageHeader } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Who We Serve | Dristy Unnayan Sangstha (DUS) Dhaka" },
      { name: "description", content: "DUS serves poor patients, elderly people, school children, villagers and medical students across Bangladesh." },
      { property: "og:title", content: "Who We Serve | DUS Dhaka" },
      { property: "og:description", content: "Free eye care for people who need it most." },
    ],
  }),
  component: Industries,
});

const list = [
  { img: imgRes, tag: "Dhaka · Slums", icon: "fa-home", title: "Poor & Needy Families", text: "Free check-ups and treatment for families who cannot afford an eye doctor." },
  { img: imgCom, tag: "Cataract · Glaucoma", icon: "fa-user", title: "Elderly People", text: "Cataract surgery and glaucoma screening for older people losing their sight." },
  { img: imgFit, tag: "Schools · Students", icon: "fa-child", title: "School Children", text: "Vision testing so every child can see the board and learn well." },
  { img: imgFm, tag: "Villages · Camps", icon: "fa-campground", title: "Rural Communities", text: "Free eye camps for villagers far from any eye hospital." },
  { img: imgMc, tag: "Medical · Engineering", icon: "fa-graduation-cap", title: "Meritorious Students", text: "Scholarships and seminars for medical and engineering students." },
];

function Industries() {
  return (
    <>
      <PageHeader title="Who We Serve" crumb="Who We Serve" image={buildings} />
      <section className="ind-section">
        <span className="ind-grid-bg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="ind-head">
            <div>
              <span className="ind-kicker">Who We Serve</span>
              <h2 className="ind-title">Free Eye Care For <em>Those Who Need It</em></h2>
            </div>
            <p className="ind-lead">From Dhaka slums to village schools, we take eye care to people who would otherwise go without it.</p>
          </div>
          <div className="ind-bento">
            {list.map((l, i) => (
              <article key={l.title} className={`ind-card ind-card--${i + 1}`}>
                <img src={l.img} alt={l.title} className="ind-img" />
                <span className="ind-shade" aria-hidden="true" />
                <span className="ind-num">{String(i + 1).padStart(2, "0")}</span>
                <div className="ind-body">
                  <span className="ind-icon"><i className={`fa ${l.icon}`}></i></span>
                  <span className="ind-tag">{l.tag}</span>
                  <h3 className="ind-card-title">{l.title}</h3>
                  <p className="ind-text">{l.text}</p>
                </div>
                <span className="ind-corner" aria-hidden="true" />
              </article>
            ))}
            <Link to="/contact" className="ind-card ind-card--cta">
              <span className="ind-kicker">Not listed?</span>
              <h3 className="ind-card-title">Need help for someone?</h3>
              <span className="ind-cta-btn">Get in touch <i className="fa fa-arrow-right"></i></span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner title="Know Someone Who Needs Eye Care?" text="Bring them to our Free Friday OPD or call us — we will help them get free treatment." button="Contact Us" />
    </>
  );
}
