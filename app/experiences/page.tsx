import Link from "next/link";
const experiences = [
  { name: "Sunset Camel Safari", price: "₹999", time: "Approx. 1 hour", type: "Desert Safari", image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?auto=format&fit=crop&w=900&q=80", alt: "Camel in the Rajasthan desert" },
  { name: "4×4 Jeep Safari", price: "₹1,200", time: "Approx. 1 hour", type: "Desert Safari", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=900&q=80", alt: "Wide open desert dunes" },
  { name: "Camel + Jeep Safari", price: "₹1,799", time: "Evening experience", type: "Desert Safari", image: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=900&q=80", alt: "Sunset over desert sand dunes" },
  { name: "Desert Camp Stay", price: "₹2,999", time: "1 night", type: "Desert Stays", image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?auto=format&fit=crop&w=900&q=80", alt: "Tent beneath a starry night sky" },
  { name: "Luxury Desert Tent", price: "₹5,999", time: "1 night", type: "Desert Stays", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80", alt: "Comfortable tent accommodation" },
  { name: "Private Dinner on the Dunes", price: "₹2,500", time: "Evening", type: "Private Experiences", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80", alt: "Private dinner table setting" },
  { name: "Jaisalmer Heritage City Tour", price: "₹1,499", time: "Half day", type: "City Tours", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=900&q=80", alt: "Golden sandstone architecture in Jaisalmer" },
  { name: "Kuldhara & Khaba Fort Excursion", price: "₹1,999", time: "Half day", type: "Excursions", image: "https://images.unsplash.com/photo-1602643163983-ed0babc39797?auto=format&fit=crop&w=900&q=80", alt: "Historic sandstone fort in Rajasthan" },
];
export default function Experiences() {
  return <section className="page"><label>CURATED IN JAISALMER</label><h1>Find your <i>experience.</i></h1>
    <p>Choose a desert safari, camp stay or private experience. These are starting prices for planning; our team confirms the exact inclusions, availability and final quote before you book.</p>
    <div className="cards experienceGrid">{experiences.map(item => <article key={item.name}><div className="imageWrap"><img src={item.image} alt={item.alt} loading="lazy" /><span>{item.type}</span></div><div className="cardBody"><h3>{item.name}</h3><p>{item.time}</p><strong>From {item.price} <small>/ person</small></strong><Link href={`/booking?experience=${encodeURIComponent(item.name)}`}>Request details ↗</Link></div></article>)}</div>
    <div className="experienceNote"><h2>Looking for something different?</h2><p>Tell us your dates, group size and the kind of desert day you have in mind. We can help plan a private experience.</p><Link className="btn" href="/booking">Plan a custom experience ↗</Link></div>
  </section>;
}