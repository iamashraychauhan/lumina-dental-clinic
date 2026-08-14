import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  HeartPulse,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import "./styles.css";

const treatments = [
  {
    id: "smile-design",
    name: "Smile Design",
    tag: "AESTHETIC",
    desc: "Personalised cosmetic planning for a balanced, natural-looking smile.",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "aligners",
    name: "Clear Aligners",
    tag: "ORTHODONTICS",
    desc: "A discreet, modern way to gradually straighten your teeth.",
    img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "implants",
    name: "Dental Implants",
    tag: "RESTORATIVE",
    desc: "Carefully planned tooth replacement focused on function and confidence.",
    img: "https://images.unsplash.com/photo-1606265752439-1f18756aa2c8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "preventive",
    name: "Preventive Care",
    tag: "GENERAL",
    desc: "Exams, cleaning and personalised prevention for long-term oral health.",
    img: "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "emergency",
    name: "Urgent Dental Care",
    tag: "URGENT",
    desc: "A calm first step when pain, swelling or a dental injury needs attention.",
    img: "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "kids",
    name: "Kids Dentistry",
    tag: "FAMILY",
    desc: "Friendly, age-appropriate visits that help children build healthy habits.",
    img: "https://images.unsplash.com/photo-1606265752439-1f18756aa2c8?auto=format&fit=crop&w=1200&q=85",
  },
];

function Header() {
  const [open, setOpen] = useState(false),
    loc = useLocation();
  const links = [
    ["/", "Home"],
    ["/treatments", "Treatments"],
    ["/doctor", "Doctor"],
    ["/experience", "Experience"],
    ["/contact", "Contact"],
  ];
  return (
    <>
      <div className="announce">
        A CALMER KIND OF DENTISTRY <span>•</span> NOW ACCEPTING NEW PATIENTS
      </div>
      <header className="header">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <b>✦ LUMINA</b>
          <small>SMILE STUDIO</small>
        </Link>
        <nav className={open ? "open" : ""}>
          {links.map(([p, n]) => (
            <Link
              key={p}
              className={loc.pathname === p ? "active" : ""}
              to={p}
              onClick={() => setOpen(false)}
            >
              {n}
            </Link>
          ))}
          <Link className="book" to="/contact" onClick={() => setOpen(false)}>
            <CalendarDays size={16} />
            Book a visit
          </Link>
        </nav>
        <button className="menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footGrid">
        <div>
          <div className="brand">
            <b>✦ LUMINA</b>
            <small>SMILE STUDIO</small>
          </div>
          <p>Thoughtful dental care with a modern, human approach.</p>
        </div>
        <div>
          <b>EXPLORE</b>
          <Link to="/treatments">Treatments</Link>
          <Link to="/doctor">Doctor</Link>
          <Link to="/experience">Experience</Link>
        </div>
        <div>
          <b>VISIT</b>
          <span>42 Garden Avenue</span>
          <span>Nagpur, Maharashtra</span>
          <span>Mon–Sat · 9:00–19:00</span>
        </div>
        <div>
          <b>CONTACT</b>
          <span>+91 98765 43210</span>
          <span>hello@luminasmile.in</span>
        </div>
      </div>
      <div className="copyright">
        © 2026 Lumina Smile Studio · Original concept website.
      </div>
    </footer>
  );
}
function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="heroText">
          <span className="eyebrow">
            MODERN DENTISTRY · DESIGNED AROUND YOU
          </span>
          <h1>
            Feel good.
            <br />
            Smile <i>bright.</i>
          </h1>
          <p>
            Personalised dental care in a calm studio where advanced technology
            meets genuine human attention.
          </p>
          <div className="actions">
            <Link className="primary" to="/contact">
              Book a visit <ArrowUpRight />
            </Link>
            <Link className="secondary" to="/treatments">
              Explore treatments <ChevronRight />
            </Link>
          </div>
          <div className="trust">
            <span>
              <ShieldCheck /> Clear, transparent care
            </span>
            <span>
              <Sparkles /> Modern technology
            </span>
            <span>
              <HeartPulse /> Comfort-first
            </span>
          </div>
        </div>
        <div className="heroImage">
          <img
            src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1500&q=85"
            alt="Dental care"
          />
        </div>
      </section>
      <section className="section intro">
        <div>
          <span className="eyebrow">A DIFFERENT DENTAL EXPERIENCE</span>
          <h2>
            Healthcare can feel <i>beautiful.</i>
          </h2>
        </div>
        <p>
          We designed Lumina around one simple idea: a dental appointment should
          feel clear, welcoming and unhurried. Every detail is designed to make
          care easier.
        </p>
      </section>
      <section className="section">
        <div className="sectionHead">
          <div>
            <span className="eyebrow">CARE, YOUR WAY</span>
            <h2>
              Explore our <i>treatments.</i>
            </h2>
          </div>
          <Link className="secondary" to="/treatments">
            View all <ArrowUpRight />
          </Link>
        </div>
        <div className="cards">
          {treatments.slice(0, 4).map((t, i) => (
            <motion.article whileHover={{ y: -7 }} className="card" key={t.id}>
              <img src={t.img} alt={t.name} />
              <div className="shade" />
              <div>
                <span>
                  0{i + 1} · {t.tag}
                </span>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <Link to={"/treatments#" + t.id}>
                  Learn more <ArrowUpRight size={15} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="doctorSplit">
        <img
          src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1100&q=85"
          alt="Dentist"
        />
        <div>
          <span className="eyebrow">MEET YOUR DENTIST</span>
          <h2>
            Expert care.
            <br />
            <i>Warmly delivered.</i>
          </h2>
          <p>
            Dr. Maya Mehta is a placeholder profile for this original frontend
            concept. Replace it with your client's verified details.
          </p>
          <div className="stats">
            <span>
              <b>12+</b>Years experience
            </span>
            <span>
              <b>4.9</b>Patient rating
            </span>
            <span>
              <b>1:1</b>Care planning
            </span>
          </div>
          <Link className="primary" to="/doctor">
            Meet Dr. Maya <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section className="testimonial">
        <span className="eyebrow">PATIENT NOTES</span>
        <div className="quote">“</div>
        <h2>
          “The whole experience felt
          <br />
          <i>so much easier</i> than I expected.”
        </h2>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((x) => (
            <Star key={x} fill="currentColor" />
          ))}
        </div>
        <p>— Aanya R., sample testimonial</p>
      </section>
      <section className="cta">
        <div>
          <span className="eyebrow">READY WHEN YOU ARE</span>
          <h2>
            Your next smile
            <br />
            <i>starts here.</i>
          </h2>
        </div>
        <Link className="darkBtn" to="/contact">
          Request an appointment <ArrowUpRight />
        </Link>
      </section>
    </>
  );
}

function Treatments() {
  return (
    <section className="page">
      <div className="pageHero">
        <span className="eyebrow">TREATMENTS</span>
        <h1>
          Care that fits
          <br />
          <i>real life.</i>
        </h1>
        <p>
          From everyday prevention to smile transformations, every treatment
          begins with a conversation.
        </p>
      </div>
      <div className="rows">
        {treatments.map((t, i) => (
          <motion.article
            id={t.id}
            className="row"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            key={t.id}
          >
            <div>
              <img src={t.img} alt={t.name} />
              <span className="number">0{i + 1}</span>
            </div>
            <div className="rowText">
              <span className="eyebrow">{t.tag}</span>
              <h2>{t.name}</h2>
              <p>{t.desc}</p>
              <p>
                We explain options clearly, plan around your goals and focus on
                a comfortable experience through follow-up.
              </p>
              <div className="check">
                <CheckCircle2 /> Personalised planning
              </div>
              <div className="check">
                <CheckCircle2 /> Clear explanation of options
              </div>
              <Link className="secondary" to="/contact">
                Discuss this treatment <ArrowUpRight />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Doctor() {
  return (
    <section className="page">
      <div className="doctorPage">
        <div>
          <span className="eyebrow">YOUR DENTIST</span>
          <h1>
            Meet
            <br />
            <i>Dr. Maya.</i>
          </h1>
          <p className="lead">
            A dentist who believes excellent care should be precise, transparent
            and kind.
          </p>
          <p>
            Dr. Maya Mehta is a fictional placeholder profile for this frontend
            concept. Replace this section with your client's real
            qualifications, registration details, experience and biography
            before publishing.
          </p>
          <div className="check">
            <CheckCircle2 /> Doctor-led consultations
          </div>
          <div className="check">
            <CheckCircle2 /> Modern diagnostics
          </div>
          <div className="check">
            <CheckCircle2 /> Patient-first planning
          </div>
          <Link className="primary" to="/contact">
            Book a consultation <ArrowUpRight />
          </Link>
        </div>
        <img
          src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=1100&q=85"
          alt="Dental professional"
        />
      </div>
      <div className="philosophy">
        <span className="eyebrow">PHILOSOPHY</span>
        <h2>
          “You should always know
          <br />
          what we're doing <i>and why.</i>”
        </h2>
      </div>
    </section>
  );
}

function Experience() {
  let steps = [
    "A warm welcome",
    "A clear conversation",
    "Digital diagnostics",
    "A personalised plan",
    "Thoughtful follow-up",
  ];
  return (
    <section className="page">
      <div className="pageHero">
        <span className="eyebrow">THE EXPERIENCE</span>
        <h1>
          Dental care,
          <br />
          <i>without the rush.</i>
        </h1>
        <p>
          A calm, contemporary clinic concept designed to feel more welcoming
          than a traditional dental visit.
        </p>
      </div>
      <div className="experience">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1500&q=85"
          alt="Dental studio"
        />
        <div>
          {steps.map((s, i) => (
            <div className="step" key={s}>
              <b>0{i + 1}</b>
              <span>
                <h3>{s}</h3>
                <p>
                  {
                    [
                      "Arrive, settle in and meet our team.",
                      "We listen before we recommend.",
                      "Modern tools help us understand your smile.",
                      "You get options explained in plain language.",
                      "We stay available after your appointment.",
                    ][i]
                  }
                </p>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="comfort">
        <div>
          <span className="eyebrow">COMFORT MATTERS</span>
          <h2>
            Small details.
            <br />
            <i>Big difference.</i>
          </h2>
        </div>
        <div className="comfortGrid">
          <span>Quiet treatment rooms</span>
          <span>Digital records</span>
          <span>Clear pricing discussions</span>
          <span>Flexible appointment times</span>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({
    name: "",
    phone: "",
    reason: "New patient consultation",
    date: "",
    message: "",
  });
  const u = (k, v) => setF({ ...f, [k]: v });
  return (
    <section className="page contact">
      <div>
        <span className="eyebrow">BOOK A VISIT</span>
        <h1>
          Let's make
          <br />
          <i>time for you.</i>
        </h1>
        <p>
          Send an appointment request and the clinic team can contact you to
          confirm a suitable time.
        </p>
        <div className="contactInfo">
          <span>
            <Phone /> +91 98765 43210
          </span>
          <span>
            <MapPin /> 42 Garden Avenue, Nagpur
          </span>
          <span>
            <Clock /> Mon–Sat · 9:00–19:00
          </span>
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        {sent ? (
          <div className="success">
            <CheckCircle2 size={52} />
            <h2>Request received.</h2>
            <p>
              Thanks {f.name || "there"}. We'll contact you to confirm the
              appointment.
            </p>
            <button
              type="button"
              className="primary"
              onClick={() => setSent(false)}
            >
              Send another
            </button>
          </div>
        ) : (
          <>
            <label>
              Name
              <input
                required
                value={f.name}
                onChange={(e) => u("name", e.target.value)}
                placeholder="Your name"
              />
            </label>
            <label>
              Phone
              <input
                required
                value={f.phone}
                onChange={(e) => u("phone", e.target.value)}
                placeholder="+91"
              />
            </label>
            <label>
              Reason
              <select
                value={f.reason}
                onChange={(e) => u("reason", e.target.value)}
              >
                <option>New patient consultation</option>
                <option>Smile design</option>
                <option>Clear aligners</option>
                <option>General check-up</option>
                <option>Urgent dental concern</option>
              </select>
            </label>
            <label>
              Preferred date
              <input
                type="date"
                value={f.date}
                onChange={(e) => u("date", e.target.value)}
              />
            </label>
            <label>
              Message
              <textarea
                rows="5"
                value={f.message}
                onChange={(e) => u("message", e.target.value)}
                placeholder="Tell us what you'd like help with"
              />
            </label>
            <button className="primary" type="submit">
              Request appointment <ArrowUpRight />
            </button>
          </>
        )}
      </form>
    </section>
  );
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </Layout>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
