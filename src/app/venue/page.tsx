import { Ext, Note, Page, Title, s } from "@/components/blocks";
import { conference } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Venue and Travel",
  description:
    "How to reach ICONICA 2027 at CHRIST (Deemed to be University), Hosur Road, Bengaluru: travel by air, rail and bus, accommodation and local attractions.",
  path: "/venue/",
});

const attractions = [
  {
    name: "Lalbagh Botanical Garden",
    text: "A historic botanical garden and green space.",
    src: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg",
    alt: "The glasshouse and fountain at Lalbagh Botanical Garden",
  },
  {
    name: "Bengaluru Palace",
    text: "A landmark associated with the city’s heritage.",
    src: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=900",
    alt: "Bengaluru Palace",
  },
  {
    name: "Vidhana Soudha",
    text: "An iconic building in central Bengaluru.",
    src: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Vidhana_Soudha%2C_front_%2801%29.jpg",
    alt: "Vidhana Soudha seen from the front",
  },
];

export default function Venue() {
  return (
    <Page
      a="Venue and"
      b="Travel"
      section="authors"
      path="/venue/"
      intro="Plan your journey to Bengaluru for ICONICA 2027, hosted at CHRIST (Deemed to be University)."
    >
      <dl className={s.defs}>
        <div>
          <dt>Host</dt>
          <dd>CHRIST (Deemed to be University)</dd>
        </div>
        <div>
          <dt>Campus address</dt>
          <dd>
            Dharmaram College Post, Hosur Road, Bengaluru – 560029, Karnataka, India.{" "}
            <Ext href={conference.directions}>Open directions</Ext>
          </dd>
        </div>
        <div>
          <dt>Conference dates</dt>
          <dd>{conference.dates}</dd>
        </div>
        <div>
          <dt>Time zone</dt>
          <dd>IST (UTC +5:30)</dd>
        </div>
        <div>
          <dt>Nearest airport</dt>
          <dd>Kempegowda International Airport (BLR)</dd>
        </div>
      </dl>
      <p>
        The previous edition was held at the Main Campus on Hosur Road. The venue and room details for ICONICA 2027
        will be confirmed by the organising committee.
      </p>
      <Note title="Before travelling">
        Please check the official ICONICA 2027 communications for confirmation of the campus, venue access, room
        location and event-day instructions.
      </Note>

      <Title a="Travel" b="Details" />
      <p>
        Bengaluru is accessible by air, rail and inter-city bus. Confirm routes and schedules with the relevant
        transport operator before departure. Travel times vary with traffic, time of day and the chosen route, so
        allow sufficient time to reach the venue.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>By air</dt>
          <dd>
            Kempegowda International Airport (BLR) serves Bengaluru. Airport taxis and airport bus services operate
            towards different parts of the city. Check current routes and stops for your destination.{" "}
            <Ext href="https://www.bengaluruairport.com/">Airport information</Ext>
          </dd>
        </div>
        <div>
          <dt>By railway</dt>
          <dd>
            Major rail stations include KSR Bengaluru City, Yesvantpur Junction and Sir M. Visvesvaraya Terminal
            Bengaluru. Check the station on your ticket and plan the onward journey to the confirmed venue.{" "}
            <Ext href="https://www.irctc.co.in/">Indian Railways booking</Ext>
          </dd>
        </div>
        <div>
          <dt>By inter-city bus</dt>
          <dd>
            Bengaluru is served by state-run and private inter-city bus operators. Drop-off points vary by operator;
            check the arrival point and onward transport before booking.{" "}
            <Ext href="https://ksrtc.karnataka.gov.in/">KSRTC information</Ext>
          </dd>
        </div>
      </dl>
      <p className={s.small}>
        Distance and journey duration depend on the route, traffic and transport service. The information above is
        general guidance, not a guaranteed travel time.
      </p>

      <Title a="" b="Accommodation" />
      <p>
        Arrange accommodation early, especially if travelling during a busy period. Confirm rates, availability,
        cancellation terms and travel time directly with the accommodation provider.
      </p>
      <dl className={s.defs}>
        <div>
          <dt>University Guest House</dt>
          <dd>
            Limited guest-house or campus accommodation may be available, subject to university policy and
            availability. Availability, charges and booking procedures for ICONICA 2027 have not yet been confirmed.
            Contact <a href={`mailto:${conference.email}`}>{conference.email}</a>.
          </dd>
        </div>
        <div>
          <dt>Nearby areas</dt>
          <dd>
            Koramangala, Dairy Circle, Adugodi, Madiwala, Jayanagar and BTM Layout. Check the precise location and
            current journey time before booking.
          </dd>
        </div>
      </dl>

      <Title a="Local" b="Attractions" />
      <p>
        Bengaluru is known for its technology ecosystem, research institutions and diverse cultural life. If your
        schedule allows, explore some of its well-known landmarks. Check opening hours, access conditions and travel
        time before visiting.
      </p>
      <div className={s.photos}>
        {attractions.map((a) => (
          <figure className={s.photo} key={a.name}>
            <img src={a.src} alt={a.alt} loading="lazy" />
            <figcaption>
              <span className="text-foreground">{a.name}.</span> {a.text}
            </figcaption>
          </figure>
        ))}
      </div>
    </Page>
  );
}
