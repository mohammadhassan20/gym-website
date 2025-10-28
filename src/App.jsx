import './App.css'

const heroImage =
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80'
const focusImage =
  'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=700&q=80'
const classesImage =
  'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=700&q=80'
const glovesImage =
  'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?auto=format&fit=crop&w=800&q=80'
const harderImage =
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80'
const testimonialImage =
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=600&q=80'

const trainerGallery = [
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1567598508481-65985588e295?auto=format&fit=crop&w=400&q=80',
]

const pricingPlans = [
  {
    name: 'One Day Pass',
    price: '$9.99/day',
    accent: 'hotpink',
    perks: ['Full gym access', 'Unlimited classes', 'Locker room access', 'Nutrition bar credit'],
  },
  {
    name: 'Month Pass',
    price: '$99/month',
    accent: 'lime',
    perks: ['24/7 access', 'Personal trainer consult', 'Progress tracking app', 'Free guest passes'],
  },
  {
    name: 'Yearly Pass',
    price: '$999/year',
    accent: 'violet',
    perks: ['Priority class booking', 'Quarterly body scans', 'Unlimited smoothie bar', 'Exclusive events'],
  },
]

function App() {
  return (
    <div className="page">
      <header className="hero" id="top">
        <nav className="nav">
          <a className="nav__logo" href="#top">
            VIVE
          </a>
          <ul className="nav__links">
            <li>
              <a href="#classes">Classes</a>
            </li>
            <li>
              <a href="#benefits">Benefits</a>
            </li>
            <li>
              <a href="#trainers">Trainers</a>
            </li>
            <li>
              <a href="#testimonials">Stories</a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
          </ul>
          <a className="btn btn--outline" href="#pricing">
            Join Membership
          </a>
        </nav>

        <div className="hero__inner">
          <div className="hero__text">
            <span className="eyebrow">Welcome to Vive Fitness</span>
            <h1>Focus on your fitness, not your loss</h1>
            <p>
              Commit to a bespoke blend of strength training and energy sessions led
              by expert coaches. Push yourself harder and discover the joy of movement
              with neon-lit studio vibes.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#pricing">
                Start Today
              </a>
              <a className="btn btn--ghost" href="#classes">
                Explore Classes
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <span className="hero__badge">24/7 Access</span>
            <img src={heroImage} alt="Athlete lifting a kettlebell" />
          </div>
        </div>
      </header>

      <main>
        <section className="section section--dark" id="classes">
          <div className="container split">
            <div className="copy">
              <span className="eyebrow eyebrow--accent">Welcome to Vive Fitness</span>
              <h2>Focus on your fitness not your loss</h2>
              <p>
                Designed to power busy city lives, our sessions blend HIIT, heavy
                strength, and mindful recovery. Each circuit is engineered to elevate
                stamina while protecting joints, keeping you in the zone longer.
              </p>
              <p>
                Join our immersive studio experience with energetic lighting, live
                DJ mixes, and seamless app check-ins.
              </p>
              <div className="chip-row">
                <span className="chip">Box HIIT</span>
                <span className="chip">Neon Cycle</span>
                <span className="chip">Recovery Lab</span>
              </div>
            </div>
            <div className="media-card">
              <img
                src={focusImage}
                alt="Athlete stretching under neon lighting"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section" id="health">
          <div className="container split">
            <div className="copy copy--narrow">
              <span className="eyebrow">Our Classes</span>
              <h2>Health is a priority here</h2>
              <p>
                Quality is our baseline. Every session is coach-led, science-based,
                and tailored for every body. We track progress with smart sensors,
                recovery lounge access, and intentional mobility work.
              </p>
            </div>
            <div className="media-card media-card--shadow">
              <img
                src={classesImage}
                alt="Focus on training with ropes and lighting"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section section--split" id="benefits">
          <div className="container split">
            <div className="media-card media-card--large">
              <img src={glovesImage} alt="Boxer wearing gloves in the gym" loading="lazy" />
            </div>
            <div className="copy copy--wide">
              <span className="eyebrow eyebrow--accent">Gym Benefits</span>
              <h2>A new art of fitness in your town</h2>
              <ul className="checklist">
                <li>24/7 gym access with keyless entry</li>
                <li>Personal trainers &amp; recovery coaches</li>
                <li>Infrared sauna &amp; ice plunge lounge</li>
                <li>Unlimited group and online classes</li>
                <li>Biometric progress tracking</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="trainers">
          <div className="container">
            <div className="section__header">
              <span className="eyebrow">Our Trainers</span>
              <h2>We train you to gain</h2>
              <p>
                A small crew of expert coaches blends power, rhythm, and mindful
                sequencing to keep you consistent. We personalize your path and keep
                energy high so every session feels iconic.
              </p>
            </div>
            <div className="gallery">
              {trainerGallery.map((src, index) => (
                <figure key={src} className="gallery__item">
                  <img src={src} alt={`Trainer ${index + 1}`} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--feature" id="testimonials">
          <div className="container split">
            <div className="copy">
              <span className="eyebrow eyebrow--accent">Transform stories</span>
              <h2>Push yourself harder</h2>
              <p>
                “The vibe is electric. From sunrise conditioning to late-night neon
                rides, I&apos;ve unlocked strength I never knew I had.”
              </p>
              <p className="quote-author">Kimberley Reid · Member since 2024</p>
            </div>
            <div className="media-card media-card--tall">
              <img
                src={harderImage}
                alt="Athlete training with suspension straps"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="section section--dark section--testimonial" id="stories">
          <div className="container split">
            <div className="media-card media-card--badge">
              <img
                src={testimonialImage}
                alt="Happy gym member holding weights"
                loading="lazy"
              />
            </div>
            <div className="copy">
              <span className="eyebrow">Trusted by our customers</span>
              <h2>Over 10k members strong</h2>
              <p>
                From corporate teams to pro athletes, the city trusts Vive for
                dynamic programming, boutique amenities, and a community-first
                atmosphere.
              </p>
            </div>
          </div>
        </section>

        <section className="section section--light" id="pricing">
          <div className="container">
            <div className="section__header">
              <span className="eyebrow eyebrow--accent">Join today</span>
              <h2>Be physically fit — join today</h2>
              <p>
                Choose the plan that matches your rhythm. Every membership unlocks
                full access to the studio, digital classes, and recovery lounges.
              </p>
              <a className="btn btn--primary" href="#top">
                Checkout Options
              </a>
            </div>
            <div className="pricing-grid">
              {pricingPlans.map((plan) => (
                <article key={plan.name} className={`pricing-card pricing-card--${plan.accent}`}>
                  <header>
                    <p className="pricing-name">{plan.name}</p>
                    <p className="pricing-price">{plan.price}</p>
                  </header>
                  <ul>
                    {plan.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <a className="btn btn--ghost" href="#top">
                    Choose Plan
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">VIVE</div>
          <p>© {new Date().getFullYear()} Vive Fitness Studio. All rights reserved.</p>
          <div className="footer__links">
            <a href="#classes">Classes</a>
            <a href="#benefits">Benefits</a>
            <a href="#pricing">Pricing</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
