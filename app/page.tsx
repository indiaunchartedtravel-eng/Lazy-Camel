import Link from "next/link";

const experiences = [
  { name: "Sunset Camel Safari", price: "From ₹999 / person", tag: "A Jaisalmer classic", image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=1200&q=85", alt: "Camel safari across the golden Thar Desert" },
  { name: "4×4 Jeep Safari", price: "From ₹1,200 / person", tag: "For the adventurous", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=85", alt: "Golden desert dunes in Rajasthan" },
  { name: "Private Dinner on the Dunes", price: "From ₹2,500 / person", tag: "Made for a special evening", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85", alt: "Warm candlelit private dining setting" },
];

const reasons = [
  ["Local experiences", "Discover the desert with a team based in Jaisalmer."],
  ["Your pace, your plan", "Choose a shared experience or ask us to arrange something private."],
  ["Clear details", "We confirm timings, inclusions and final pricing with you before booking."],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="shade" />
      <div className="heroText">
        <label>THE GOLDEN CITY · RAJASTHAN</label>
        <h1>Find your kind<br />of <i>desert.</i></h1>
        <p>Slow down, follow the dunes and discover Jaisalmer through camel safaris, desert nights and thoughtful local experiences.</p>
        <div className="heroActions">
          <Link className="btn" href="/experiences">Explore experiences ↗</Link>
          <Link className="textLink lightLink" href="/booking">Plan a private trip</Link>
        </div>
      </div>
      <div className="heroNote">JAISALMER, INDIA <span>·</span> THE THAR DESERT</div>
    </section>

    <section className="intro">
      <label>A DIFFERENT WAY TO DISCOVER</label>
      <h2>Come for the dunes.<br /><i>Stay for the stories.</i></h2>
      <p>From a quiet camel ride at sunset to dinner beneath an open desert sky, make time for the moments that stay with you long after the journey.</p>
    </section>

    <section className="catalog">
      <label>THE DESERT, YOUR WAY</label>
      <h2>Experiences worth travelling for.</h2>
      <div className="cards">
        {experiences.map((item) => <article key={item.name}>
          <div className="imageWrap"><img src={item.image} alt={item.alt} loading="lazy" /><span>{item.tag}</span></div>
          <div className="cardBody"><h3>{item.name}</h3><p>{item.price}</p><Link href="/booking">Ask about this experience ↗</Link></div>
        </article>)}
      </div>
      <div className="catalogFoot"><Link href="/experiences">See all Jaisalmer experiences ↗</Link></div>
    </section>

    <section className="why">
      <div><label>GOOD TO KNOW</label><h2>Made for the way<br /><i>you want to travel.</i></h2></div>
      <div className="reasonList">{reasons.map(([title, copy], index) => <div className="reason" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}</div>
    </section>

    <section className="cta">
      <div><label>YOUR DESERT STORY STARTS HERE</label><h2>Let's plan a day<br />to remember.</h2></div>
      <div><p>Tell us when you're visiting and what you'd love to experience. We'll help you shape the plan.</p><Link className="btn" href="/booking">Talk to our team ↗</Link></div>
    </section>
  </>;
}
