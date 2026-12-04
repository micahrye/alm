import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { MediaImage } from "@/components/media-image";
import { Container, Kicker, Section, SectionHeading } from "@/components/section";
import { CtaBand } from "@/components/cta-band";
import { homeImages, site } from "@/content/site";

export const metadata: Metadata = {
  title: "The Design Center in Valley Center",
  description:
    "Meet with our team, review your 3D design and choose pavers, wall block, fencing and fountains in one place. 28714 Valley Center Road, Valley Center. Opening early 2027, by appointment.",
  alternates: { canonical: "/design-center/" },
};

type Shot = { id: string; alt: string; caption?: string };

function ImageGrid({ shots, columns = 3 }: { shots: Shot[]; columns?: 2 | 3 }) {
  return (
    <div
      className={
        columns === 2
          ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
          : "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      }
    >
      {shots.map((shot) => (
        <figure key={shot.id} className="group relative overflow-hidden bg-forest-2">
          <div className="relative aspect-[4/3]">
            <MediaImage
              id={shot.id}
              alt={shot.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          {shot.caption && (
            <figcaption className="absolute bottom-0 left-0 bg-ink/90 px-3 py-2 text-[0.6rem] tracking-[0.28em] uppercase text-cream">
              {shot.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

const siteToday: Shot[] = [
  {
    id: "a841a14a71752090964d6e356eb9f91a",
    alt: "The Courtyard sign at 28714 Valley Center Road, with a bare planter marked for planting",
    caption: "Before · the courtyard",
  },
  {
    id: "0af8e9a568d5c2ac72aa796808255a67",
    alt: "The Courtyard seen from Valley Center Road",
    caption: "Before · from the road",
  },
  {
    id: "6161a6cf4b8eea7c98987ec6fc65eada",
    alt: "Bare side yard beside the courtyard and its iron fence",
    caption: "Before · side yard",
  },
  {
    id: "4c7b711349fbe3ebfaab9f212f7a32df",
    alt: "Bare rear yard beside the pergola and wood fence",
    caption: "Before · rear yard",
  },
  {
    id: "20752e66e4311c7a75c60634dcddec01",
    alt: "The Design Center entry today, with the Advanced Landscape sign, curving walk and boulders",
    caption: "The entry today",
  },
];

const underway: Shot[] = [
  {
    id: "0acbe430f9a1cda728ab4d71c704a28b",
    alt: "Entry island before planting, with boulders, pines and new stone edging",
    caption: "Step 1 · prep",
  },
  {
    id: "4ed88ea5fc671ded317ff69f5b0660c7",
    alt: "Plants set out in pots on the entry island before planting",
    caption: "Step 2 · layout",
  },
  {
    id: "04de3ab040039e1dc30dd61385e5f369",
    alt: "Entry island planted with grasses and succulents and mulched",
    caption: "Step 3 · planted",
  },
];

const hardscape: Shot[] = [
  {
    id: "4c6eebfce244f1bca9a0a8181200ba3f",
    alt: "Cobblestone paver plaza with curved border, turf and paver paths in front of the building",
    caption: "Courtyard · hardscape complete",
  },
  {
    id: "9fd57e1555869c80d5d35bea6ec4b034",
    alt: "Cobblestone seating terrace with a block seat wall under a mature tree",
    caption: "Seating terrace",
  },
  {
    id: "77a9ea61f602af34b5a5fc9ecc177d0e",
    alt: "Side walkway of bordered paver pads with turf strips and river cobble",
    caption: "Side walk",
  },
  {
    id: "e74680a6d7922e5a81252ed7aed4c89a",
    alt: "Large-format paver patio with a charcoal band beside the building",
    caption: "Large-format patio",
  },
  {
    id: "1d78379d6eb718819cf1186f9a7fad18",
    alt: "Angelus Paving Stones display board at the Design Center",
    caption: "Angelus display",
  },
  {
    id: "e948905abdf9fca3e32bdde458191215",
    alt: "The courtyard today with cobblestone plaza, turf and paver paths",
    caption: "Courtyard today",
  },
];

const finishing: Shot[] = [
  {
    id: "4dd482189c1dd3ab0cfeb40584d0e485",
    alt: "The pergola walk today",
    caption: "Today · hardscape complete",
  },
  {
    id: "f338b6862aaaa4a852cd4c0cd0e0527a",
    alt: "Rendering of the finished courtyard at dusk with patio cover, outdoor kitchen, dining and planting",
    caption: "Rendering · outdoor kitchen & planting",
  },
  {
    id: "43ed3116a2c320b84df97d5dd23f31c4",
    alt: "The side walk today",
    caption: "Today · side walk",
  },
  {
    id: "b80ece4d4218f8461bdbc2b2017cc2d4",
    alt: "Rendering of the side walk with lit columnar cactus and agave planting",
    caption: "Rendering · cactus & agave garden",
  },
  {
    id: "ad0503984867c9b0ebe33523ae6a399c",
    alt: "Rendering of the pergola patio with olive tree, lavender and agave planting",
    caption: "Rendering · pergola patio",
  },
  {
    id: "f4bcff6f65e36695a0118f5c3141aa52",
    alt: "Rendering of the front entry with olive trees, sign, path lights and planting",
    caption: "Rendering · front entry",
  },
];

const showroom: Shot[] = [
  {
    id: "0967ab1ccc267ae31bc76ddf9c585d3e",
    alt: "Interior concept: showroom with moss logo wall, coffee bar, design table and material boards",
    caption: "Showroom · concept",
  },
  {
    id: "dbb9aa85fdbb363ab609b64b1fa59b6a",
    alt: "Interior concept: Belgard, Angelus, natural stone and turf sample boards behind a design table with a fire feature",
    caption: "Material wall · concept",
  },
  {
    id: "0e6a44166d34faa14191a609d33e059a",
    alt: "Interior concept: stone bowl fountains and a boulder garden display beside the design table",
    caption: "Fountain display · concept",
  },
  {
    id: "beed02e5bd0357cf9f1d3d024b150f3f",
    alt: "Interior concept: coffee bar with a living moss wall and the Advanced Landscape logo",
    caption: "Coffee bar · concept",
  },
];

const why = [
  {
    title: "The best materials, side by side",
    body: "Our top paving, wall block and stone on display together, so decisions come faster.",
  },
  {
    title: "Anything else, brought to you",
    body: "If we don't have a sample here, our suppliers will bring it to your home or to the Design Center for a closer look.",
  },
  {
    title: "A featured product, always changing",
    body: "Inside the showroom, a rotating feature space highlights a product we believe adds real value to outdoor living, like a favorite barbecue line or lighting system.",
  },
  {
    title: "Built around the homeowner",
    body: "The Design Center exists to make your project easier and to streamline every step from idea to install.",
  },
];

export default function DesignCenterPage() {
  return (
    <>
      <section className="relative flex min-h-[80svh] flex-col overflow-hidden bg-ink">
        <MediaImage
          id={homeImages.designCenterHero}
          alt={homeImages.designCenterHeroAlt}
          fill
          priority
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/35 to-ink/95"
        />
        <Container className="relative flex flex-1 flex-col justify-end pt-28 pb-14">
          <div className="flex max-w-4xl flex-col gap-6">
            <p className="kicker text-gold">Design Center · Opening early 2027</p>
            <h1 className="font-display balance text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.92] text-cream">
              Our own showroom,
              <br />
              <span className="italic">built in the open.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-[#e3ddd1]">
              See, touch and compare every material in one place — at our office on Valley Center
              Road.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/contact/" className="btn btn-gold">
                Book a private visit
              </Link>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                Get directions
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="forest">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="flex flex-col gap-6">
            <Kicker>Why we built it</Kicker>
            <h2 className="font-display balance text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">
              Built to save <span className="italic">you time.</span>
            </h2>
            <p className="font-display text-[clamp(1.5rem,2.2vw,1.9rem)] leading-[1.35] text-cream/90">
              We bought this building so our clients could see, touch and compare materials in one
              place, inside our own office. No battling showrooms, hunting for parking or driving
              from supplier to supplier.
            </p>
          </div>
          <div className="grid gap-5">
            {why.map((item) => (
              <div key={item.title} className="border-t border-line-2 pt-5">
                <h3 className="font-display text-2xl leading-tight">{item.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="flex flex-col gap-10">
          <SectionHeading
            tone="light"
            kicker="The site today"
            title={
              <>
                A classic courtyard, <span className="italic">ready for more.</span>
              </>
            }
            intro="A mission-style courtyard building on Valley Center Road, with bare beds, tired entries and plenty of potential. This is where we started."
          />
          <ImageGrid shots={siteToday} />
        </div>
      </Section>

      <Section tone="forest">
        <div className="flex flex-col gap-10">
          <SectionHeading
            kicker="Underway"
            title={
              <>
                From dirt <span className="italic">to planted.</span>
              </>
            }
            intro="Grading is underway out back, and the first beds are already in, starting with the entry island at the drive."
          />
          <ImageGrid shots={underway} />
        </div>
      </Section>

      <Section tone="ink">
        <div className="flex flex-col gap-10">
          <SectionHeading
            kicker="Hardscape complete"
            title={
              <>
                Every paver, <span className="italic">in place.</span>
              </>
            }
            intro="All hardscape is in: a cobblestone plaza, paver walks with turf strips, large-format patios, seat walls and composite fencing."
          />
          <ImageGrid shots={hardscape} />
        </div>
      </Section>

      <Section tone="cream">
        <div className="flex flex-col gap-10">
          <SectionHeading
            tone="light"
            kicker="Finishing touches"
            title={
              <>
                Today, <span className="italic">and what is coming.</span>
              </>
            }
            intro="Patio covers, the outdoor kitchen and the finished planting are next. These renderings show the plan beside the real hardscape today."
          />
          <ImageGrid shots={finishing} />
        </div>
      </Section>

      <Section tone="forest">
        <div className="flex flex-col gap-10">
          <SectionHeading
            kicker="The showroom"
            title={
              <>
                Designed to feel <span className="italic">like your future backyard.</span>
              </>
            }
            intro="Warm light, a living moss wall, a coffee bar, a design table with a fire feature, and material walls for Belgard, Angelus, stone and turf."
          />
          <ImageGrid shots={showroom} columns={2} />
          <p className="max-w-2xl text-[0.9rem] leading-relaxed text-sage">
            Interior images are concepts. We will swap in real photos as the showroom, displays and
            courtyard are finished.
          </p>
        </div>
      </Section>

      <Section tone="cream2">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Kicker tone="gold-ink">Visit by appointment</Kicker>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-none">
              The Courtyard, <span className="italic">Suite B.</span>
            </h2>
            <address className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-snug not-italic text-ink">
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <p className="text-[1rem] leading-relaxed text-body-dark">
              Opening early 2027 · {site.hours}
              <br />
              By appointment · Walk-ins welcome when we are available
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/contact/" className="btn btn-dark">
                Book a private visit
              </Link>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                <MapPin className="size-4" />
                Open in maps
              </a>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-4 border-t border-line-cream pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <p className="text-[0.7rem] tracking-[0.24em] text-gold-ink uppercase">How a visit works</p>
            {[
              ["Book a time", "By appointment, so a designer is yours. Walk-ins welcome when we're free."],
              ["Bring your vision", "Send site photos or images you love. They'll be on the board when you arrive."],
              ["Walk the materials", "Compare samples side by side. Anything not on hand arrives the next day."],
              ["Leave with a direction", "Your selections go straight into your design and proposal."],
            ].map(([title, body], i) => (
              <div key={title} className="flex gap-4 border-t border-line-cream pt-4 first:border-t-0 first:pt-0">
                <span className="font-display text-2xl text-gold-deep">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl leading-tight text-ink">{title}</h3>
                  <p className="text-[0.9rem] leading-relaxed text-body-dark">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        kicker="Coming early 2027"
        title={
          <>
            Real photos, <span className="italic">as it comes together.</span>
          </>
        }
        body="Until the doors open, we can bring samples to your property or meet you at the site."
      />
    </>
  );
}
