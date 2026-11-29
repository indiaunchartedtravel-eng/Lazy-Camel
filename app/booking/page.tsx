export default function Booking({ searchParams }: { searchParams?: { experience?: string } }) {
  const selected = searchParams?.experience || "Sunset Camel Safari";
  return <section className="page booking">
    <label>LET'S MAKE IT HAPPEN</label>
    <h1>Plan your <i>desert experience.</i></h1>
    <p>Tell us a little about your trip. Our team will confirm availability, inclusions and final pricing before any booking is accepted.</p>
    <form>
      <label>Your name<input name="name" placeholder="Enter your name" required /></label>
      <label>Email<input name="email" type="email" placeholder="you@example.com" required /></label>
      <label>WhatsApp / phone<input name="phone" placeholder="Your contact number" required /></label>
      <label>Experience<select name="experience" defaultValue={selected}>
        <option>Sunset Camel Safari</option><option>4x4 Jeep Safari</option><option>Camel + Jeep Safari</option><option>Desert Camp Stay</option><option>Luxury Desert Tent</option><option>Private Dinner on the Dunes</option><option>Jaisalmer city tour</option><option>Other</option>
      </select></label>
      <label>Travel date<input name="date" type="date" required /></label>
      <label>Guests<input name="guests" type="number" min="1" defaultValue="2" /></label>
      <label>Message<textarea name="message" rows={4} placeholder="Tell us what kind of experience you have in mind" /></label>
      <button className="btn" type="button" disabled>Enquiries open at launch</button>
    </form>
    <div className="experienceNote"><h2>Preview contact details</h2><p>Demo phone: +91 00000 00000. This is a placeholder only and is not a working WhatsApp or booking number.</p></div>
    <small>Preview version only. Enquiry submission, WhatsApp and payments will be activated before the planned launch.</small>
  </section>;
}