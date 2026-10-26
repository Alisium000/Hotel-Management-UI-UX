import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  Dumbbell,
  Flower2,
  Quote,
  Sparkles,
  Waves,
  Wifi,
  Wine,
} from 'lucide-react'
import Footer from '../components/Footer.jsx'
import Navbar from '../components/Navbar.jsx'
import RoomCard from '../components/RoomCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const rooms = [
  {
    name: 'Deluxe Room',
    tag: 'A considered classic',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85',
    alt: 'Sunlit hotel bedroom with a king bed and warm natural textures',
    description: 'A quietly comfortable retreat, finished in soft tones and natural textures.',
    guests: '2',
    bed: '1 king bed',
  },
  {
    name: 'Executive Suite',
    tag: 'Room to settle in',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85',
    alt: 'Serene hotel suite with a spacious bed, lounge area, and soft daylight',
    description: 'Thoughtful extra space for slow mornings, long stays, and everything between.',
    guests: '3',
    bed: '1 king + daybed',
  },
  {
    name: 'Presidential Suite',
    tag: 'The signature stay',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
    alt: 'Elegant suite living room with a sofa, warm wood, and a restful neutral palette',
    description: 'A generous private hideaway with room to gather, unwind, and stay awhile.',
    guests: '4',
    bed: '1 king + twin beds',
  },
]

const amenities = [
  { icon: Waves, title: 'Swimming Pool', description: 'A calm, open-air pool made for an unhurried afternoon.' },
  { icon: Coffee, title: 'Restaurant & Dining', description: 'Seasonal, locally inspired plates from morning to evening.' },
  { icon: Dumbbell, title: 'Fitness Center', description: 'A bright, well-equipped space to keep your own rhythm.' },
  { icon: Flower2, title: 'Spa & Wellness', description: 'Restorative treatments and room to simply exhale.' },
  { icon: Wifi, title: 'Complimentary Wi-Fi', description: 'Stay connected when you need to, unplug when you don’t.' },
  { icon: Wine, title: 'Meetings & Events', description: 'Thoughtful settings for meaningful gatherings and occasions.' },
]

const testimonials = [
  {
    quote: 'The kind of place where you arrive with a full calendar and somehow remember how to slow down.',
  },
  {
    quote: 'Warm, considered, and never overdone. Every little detail made our weekend feel like a real pause.',
  },
  {
    quote: 'Sunlit mornings, a beautiful room, and nowhere in particular we needed to be. Just right.',
  },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src="/images/amihan-coastal-retreat.png"
            alt="A serene infinity pool beside a minimalist stone retreat overlooking the sea at dusk"
          />
          <div className="hero__shade" />
          <div className="hero__content page-container">
            <p className="hero__eyebrow"><span /> A BOUTIQUE COASTAL RETREAT</p>
            <h1 id="hero-title">Your next escape<br />begins <em>here.</em></h1>
            <p className="hero__description">
              Find your own kind of stillness. Thoughtful stays, island air, and a little more room to be.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="#rooms">Explore our rooms <ArrowUpRight size={16} /></a>
              <a className="button button--outline-light" href="#about">Discover the hotel</a>
            </div>
          </div>
          <a href="#about" className="hero__scroll" aria-label="Scroll to discover the hotel">
            <span>SCROLL TO DISCOVER</span><ArrowDown size={16} />
          </a>
          <p className="hero__location">A QUIET ESCAPE BY THE SEA</p>
        </section>

        <section className="intro section-pad" id="about">
          <div className="page-container intro__grid">
            <div className="intro__visual">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
                alt="Quiet hotel lounge with natural wood, inviting seating, and soft daylight"
                loading="lazy"
              />
              <div className="intro__note"><span>AN EASIER PACE</span><strong>Room to<br />breathe.</strong></div>
              <span className="intro__image-caption">A PLACE TO FEEL A LITTLE MORE LIKE YOURSELF</span>
            </div>
            <div className="intro__copy">
              <p className="eyebrow">A WARM WELCOME, ALWAYS</p>
              <h2>Not just a place to stay.<br /><em>A place to feel.</em></h2>
              <p>
                Some places ask you to do more. We think a good escape gives you permission to do a little less.
                At Amihan House, easygoing Filipino hospitality meets considered design and the quiet beauty of the coast.
              </p>
              <p>
                Come as you are. Find your rhythm. Leave feeling more like yourself.
              </p>
              <a className="text-link" href="#amenities">A little about the experience <ArrowRight size={16} /></a>
              <div className="intro__signature"><span className="intro__signature-mark">A</span><span>Made for slower days<br /><strong>Amihan House</strong></span></div>
            </div>
          </div>
        </section>

        <section className="rooms-section section-pad" id="rooms">
          <div className="page-container">
            <div className="rooms-section__top">
              <SectionHeading
                eyebrow="A PLACE OF YOUR OWN"
                title={<>Stay a little.<br /><em>Or stay awhile.</em></>}
                description="Three thoughtful room types, each with its own way of making you feel at home."
              />
              <a className="text-link rooms-section__all" href="#contact">Find your room <ArrowUpRight size={16} /></a>
            </div>
            <div className="rooms-grid">
              {rooms.map((room) => <RoomCard key={room.name} room={room} />)}
            </div>
          </div>
        </section>

        <section className="amenities-section section-pad" id="amenities">
          <div className="page-container">
            <div className="amenities-section__heading">
              <SectionHeading
                eyebrow="THE LITTLE THINGS, THOUGHTFULLY DONE"
                title={<>Everything you need.<br /><em>Nothing you don’t.</em></>}
                description="Space to move, moments to unwind, and thoughtful touches that make the day your own."
              />
              <span className="amenities-section__index">01 <span>/</span> 06</span>
            </div>
            <div className="amenities-grid">
              {amenities.map(({ icon: Icon, title, description }, index) => (
                <article className="amenity" key={title}>
                  <div className="amenity__top"><Icon size={23} strokeWidth={1.45} /><span>0{index + 1}</span></div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="promise-section" aria-labelledby="promise-title">
          <div className="promise-section__image">
            <img
              src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1500&q=85"
              alt="Open-air hotel architecture surrounded by lush tropical greenery"
              loading="lazy"
            />
          </div>
          <div className="promise-section__content">
            <p className="eyebrow">WHY CHOOSE AMIHAN HOUSE</p>
            <h2 id="promise-title">The best plans<br />are sometimes<br /><em>no plans at all.</em></h2>
            <p>At Amihan House, your stay isn’t a checklist. It’s a chance to reconnect—with the place, the people you came with, and yourself.</p>
            <ul>
              <li><Check size={16} /> A warm welcome, never a script</li>
              <li><Check size={16} /> Thoughtful comforts, just where you need them</li>
              <li><Check size={16} /> Local character in every considered detail</li>
            </ul>
            <a className="button button--dark" href="#contact">Make yourself at home <ArrowUpRight size={16} /></a>
            <Sparkles className="promise-section__sparkle" size={24} strokeWidth={1} aria-hidden="true" />
          </div>
        </section>

        <section className="testimonials-section section-pad" id="testimonials">
          <div className="page-container">
            <SectionHeading
              eyebrow="THE AMIHAN FEELING"
              title={<>A feeling worth<br /><em>taking with you.</em></>}
              centered
            />
            <div className="testimonials-grid">
              {testimonials.map((item) => (
                <figure className="testimonial" key={item.quote}>
                  <Quote size={22} strokeWidth={1.4} aria-hidden="true" />
                  <blockquote>{item.quote}</blockquote>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-section__photo">
            <img
              src="https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1600&q=85"
              alt="A calm tropical shoreline at golden hour"
              loading="lazy"
            />
          </div>
          <div className="contact-section__panel">
            <p className="eyebrow">WHENEVER YOU’RE READY</p>
            <h2>Let the coast<br /><em>come to you.</em></h2>
            <p>From quiet mornings to salt-air evenings, discover a stay with room for what matters.</p>
            <a className="button button--dark" href="#rooms">
              Explore our rooms <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
