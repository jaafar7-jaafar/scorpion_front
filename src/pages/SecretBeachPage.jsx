import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import ArticleLayout from '../components/ArticleLayout';
import FaqList from '../components/FaqList';
import CtaBand from '../components/CtaBand';
import IslandMap from '../components/IslandMap';
import { SECRET_BEACH_FAQS } from '../seo/faqs';
import { WHATSAPP_URL } from '../seo/site';

const TOC = [
  { id: 'quick-facts', label: 'Quick facts' },
  { id: 'where', label: 'Where is Secret Beach?' },
  { id: 'route', label: 'The route' },
  { id: 'road', label: 'Road conditions' },
  { id: 'bring', label: 'What to bring' },
  { id: 'which-cart', label: 'Which cart to rent' },
  { id: 'secret-beach-faq', label: 'FAQ' },
];

const FACTS = [
  ['schedule', 'Drive time', 'About 30 to 45 minutes from central San Pedro'],
  ['route', 'Distance', 'Roughly 7 miles (11 km) each way'],
  ['add_road', 'Road', 'Paved main road north, then an unpaved road west'],
  ['wb_twilight', 'Head back', 'At least an hour before sunset: the road is unlit'],
];

const ROUTE = [
  ['Leave from your hotel, resort, or Airbnb', 'Your Scorpion golf cart is delivered free to where you are staying in San Pedro, so the trip starts at your door.'],
  ['Head north across the river', 'Drive north through town to the Boca del Rio area and cross the bridge to the north of Ambergris Caye.'],
  ['Follow the main road north', 'The main road north of the bridge is paved. Keep your speed down and watch for other carts, bicycles, and pedestrians.'],
  ['Turn west toward the lagoon', 'Turn left onto the dirt road that crosses the island to Secret Beach on the lagoon side. Ask us for current directions before you go.'],
  ['Take the last stretch slowly', 'The unpaved section has potholes, especially after rain. Go slowly, then park near the beach.'],
];

const BRING = [
  "Your driver's license (carry the original card, not a photo)",
  'Drinking water, sunscreen, a hat, and sunglasses',
  'Cash for beach bars, food, and small vendors',
  'Swimwear, a towel, and a dry bag for your phone',
  'A charged phone with our WhatsApp number saved: +501 600-7672',
];

export default function SecretBeachPage({ onBookNow }) {
  return (
    <article>
      <Seo />
      <PageHero
        crumb="Secret Beach by Golf Cart"
        eyebrow="Ambergris Caye day trip"
        title="How to Get to Secret Beach by Golf Cart"
        lead="Secret Beach is the most popular golf cart day trip on Ambergris Caye, Belize. Here is the route from San Pedro, how long the drive takes, what the road is like, and what to bring so your day goes smoothly."
      />

      <ArticleLayout toc={TOC} onBookNow={onBookNow}>
        <section id="quick-facts" aria-labelledby="quick-facts-heading">
          <h2 id="quick-facts-heading">Secret Beach by golf cart: quick facts</h2>
          <ul className="!mt-6 grid gap-3 sm:grid-cols-2">
            {FACTS.map(([icon, label, value]) => (
              <li key={label} className="card flex items-start gap-4 p-5">
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sun-soft text-amber-800">
                  <span className="material-symbols-outlined">{icon}</span>
                </span>
                <span>
                  <strong className="block text-primary">{label}</strong>
                  <span className="mt-1 block text-[15px] leading-relaxed text-zinc-600">{value}</span>
                </span>
              </li>
            ))}
          </ul>
          <p>Times and road conditions change with the weather. Message us on <a href={WHATSAPP_URL}>WhatsApp</a> before you set off and we will tell you what to expect that day.</p>
        </section>

        <section id="where">
          <h2>Where is Secret Beach?</h2>
          <p>Secret Beach is on the west (lagoon) side of Ambergris Caye, north of San Pedro town. Unlike the east coast, which faces the Belize Barrier Reef, this side of the island has calm, shallow, turquoise water that is easy to wade into. It is lined with beach bars and clubs, loungers, and swings in the water, which makes it a favorite for a full day out.</p>
          <p>There is no public bus to Secret Beach, so most visitors go by golf cart or taxi. A golf cart lets you choose when you leave, stop along the way, and come back on your own schedule.</p>
          <div className="!mt-6"><IslandMap onBookNow={onBookNow} initial="secret-beach" stacked /></div>
        </section>

        <section id="route">
          <h2>The route from San Pedro to Secret Beach</h2>
          <ol className="!mt-6 grid gap-3 !pl-0">
            {ROUTE.map(([title, text], i) => (
              <li key={title} className="card flex items-start gap-4 p-5">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
                <span>
                  <strong className="block text-primary">{title}</strong>
                  <span className="mt-1 block text-[15px] leading-relaxed text-zinc-600">{text}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="road">
          <h2>Road conditions and driving tips</h2>
          <ul>
            <li>Plan on 30 to 45 minutes each way, and longer after heavy rain.</li>
            <li>The unpaved road to Secret Beach has potholes and puddles. Slow down and steer around them rather than through them.</li>
            <li>There is no street lighting on the Secret Beach road. Leave the beach at least an hour before sunset.</li>
            <li>Traffic in Belize drives on the right. Share the road with care: you will meet other golf carts, trucks, and bicycles.</li>
            <li>Do not drink and drive. Police checkpoints do happen, and the road back to town needs your full attention.</li>
            <li>If anything goes wrong with the cart, stay with it and call or WhatsApp us at <a href={WHATSAPP_URL}>+501 600-7672</a>.</li>
          </ul>
        </section>

        <section id="bring">
          <h2>What to bring to Secret Beach</h2>
          <ul>
            {BRING.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p>Mornings are cooler and calmer on the road. An early start also gives you a long day at the beach before you need to head back.</p>
        </section>

        <section id="which-cart">
          <h2>Which golf cart is best for Secret Beach?</h2>
          <p>Both carts make the trip. A <strong>4-seater (from $35/day)</strong> is easy to handle and park, and suits couples and small families. A <strong>6-seater (from $65/day)</strong> keeps a bigger group together, with room for coolers and beach bags. <Link to="/cars">Compare golf cart rates and sizes</Link>.</p>
          <p>Planning more stops? See <Link to="/things-to-do-in-san-pedro-by-golf-cart">things to do on Ambergris Caye by golf cart</Link>, or read the <Link to="/san-pedro-golf-cart-rental-guide">San Pedro golf cart rental guide</Link> for licenses, delivery, and booking tips.</p>
        </section>

        <FaqList faqs={SECRET_BEACH_FAQS} title="Secret Beach by golf cart: FAQ" id="secret-beach-faq" />

        <section className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 md:p-8">
          <h2>Book your golf cart for Secret Beach</h2>
          <p>Tell us your dates, group size, and where you are staying in San Pedro. We will confirm availability and deliver your cart, ready for the drive.</p>
          <button onClick={onBookNow} className="btn-primary">Request Availability</button>
          <p>Questions first? <Link to="/contact">Contact our San Pedro team</Link>.</p>
        </section>
      </ArticleLayout>

      <CtaBand onBookNow={onBookNow} location="secret_beach_cta" />
    </article>
  );
}
