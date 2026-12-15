import { ArrowDown, CalendarDays, Clock3, Heart, MapPin, Navigation } from "lucide-react";

import { Countdown } from "./Countdown";
import { Mandala, MarigoldBorder, OrnamentalDivider, PetalField } from "./Ornaments";
import { RsvpForm } from "./RsvpForm";
import { SectionReveal } from "./SectionReveal";

export function WeddingInvitation() {
  return (
    <div className="overflow-hidden bg-background">
      <header className="sticky top-0 z-40 border-b border-gold/25 bg-background">
        <nav
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8"
          aria-label="Invitation navigation"
        >
          <a
            href="#invitation"
            className="font-script text-3xl text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            R <span className="text-gold">&</span> V
          </a>
          <div className="flex items-center gap-5 font-sans text-[0.6rem] font-medium tracking-[0.18em] text-sage uppercase sm:gap-9 sm:text-xs">
            <a className="hidden transition-colors hover:text-primary sm:inline" href="#reception">
              Celebration
            </a>
            <a className="hidden transition-colors hover:text-primary sm:inline" href="#countdown">
              Countdown
            </a>
            <a
              className="border-b border-gold pb-1 text-primary transition-colors hover:text-sage"
              href="#rsvp"
            >
              RSVP
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section
          id="invitation"
          className="paper-texture relative px-5 pt-6 pb-20 text-center sm:px-8 sm:pb-28"
          aria-labelledby="couple-heading"
        >
          <MarigoldBorder />
          <Mandala className="absolute top-32 -left-36 size-80 text-gold opacity-10 sm:-left-24 sm:size-96" />
          <Mandala className="absolute -right-40 bottom-20 size-96 text-sage opacity-10 sm:-right-28" />
          <PetalField />

          <div className="relative mx-auto max-w-4xl pt-14 sm:pt-20">
            <div className="space-y-1.5 font-display text-base leading-6 text-sage sm:text-lg">
              <p>॥ Shree Ganeshaya Namaha ॥</p>
              <p>॥ Shree Mangesh Mahalaxmi Prasanna ॥</p>
              <p>॥ Shree Ram Prasanna ॥</p>
            </div>

            <div className="my-10">
              <OrnamentalDivider />
            </div>

            <p className="font-sans text-[0.62rem] font-medium tracking-[0.28em] text-muted-foreground uppercase">
              Parents of the Groom
            </p>
            <p className="mt-4 font-display text-2xl leading-8 text-foreground sm:text-3xl">
              Sou. Beena & Shri. Mangesh R. Saraph
              <span className="block text-xl text-muted-foreground sm:text-2xl">of Belagavi.</span>
            </p>
            <p className="mx-auto mt-6 max-w-2xl font-display text-xl leading-8 text-muted-foreground italic sm:text-2xl sm:leading-9">
              Request the gracious presence of family and friends on the auspicious occasion of the
              wedding reception of their son.
            </p>

            <div className="relative mx-auto mt-14 max-w-3xl border-y border-gold/45 px-2 py-12 sm:px-10 sm:py-16">
              <span
                className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold"
                aria-hidden="true"
              />
              <p className="font-sans text-[0.6rem] font-medium tracking-[0.32em] text-sage uppercase">
                Groom
              </p>
              <h1
                id="couple-heading"
                className="mt-3 font-script text-7xl leading-tight text-primary sm:text-9xl"
              >
                ROHAN
              </h1>
              <p className="mx-auto mt-3 max-w-xl font-display text-base leading-7 text-muted-foreground sm:text-lg">
                (Grand S/o. Late Smt. Veena & Late Shri. Ramkrishna P. Saraph)
              </p>

              <div className="my-8 flex items-center justify-center gap-5" aria-hidden="true">
                <span className="h-px w-16 bg-gold/50 sm:w-24" />
                <Heart className="size-5 text-rose" strokeWidth={1.25} />
                <span className="font-display text-xl text-gold italic">with</span>
                <Heart className="size-5 text-rose" strokeWidth={1.25} />
                <span className="h-px w-16 bg-gold/50 sm:w-24" />
              </div>

              <p className="font-sans text-[0.6rem] font-medium tracking-[0.32em] text-sage uppercase">
                Bride
              </p>
              <p className="mt-3 font-script text-6xl leading-tight text-primary sm:text-8xl">
                CS VAISHNAVI
              </p>
              <p className="mx-auto mt-3 max-w-xl font-display text-base leading-7 text-muted-foreground sm:text-lg">
                (D/o. Sou. Urmila & Shri. Bhaskar Phatarphod of Belagavi)
              </p>
              <span
                className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rotate-45 bg-gold"
                aria-hidden="true"
              />
            </div>

            <a
              href="#countdown"
              className="mt-12 inline-flex items-center gap-3 font-sans text-[0.65rem] font-medium tracking-[0.22em] text-sage uppercase transition-colors hover:text-primary"
            >
              Discover our celebration
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        <SectionReveal
          id="countdown"
          className="relative overflow-hidden bg-primary px-5 py-20 sm:px-8 sm:py-28"
          labelledBy="countdown-heading"
        >
          <Mandala className="absolute top-1/2 left-1/2 size-[36rem] -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.055]" />
          <div className="relative mx-auto max-w-5xl text-center">
            <p className="font-sans text-[0.65rem] font-medium tracking-[0.28em] text-accent uppercase">
              The countdown has begun
            </p>
            <h2
              id="countdown-heading"
              className="mt-4 mb-12 font-script text-6xl text-primary-foreground sm:text-7xl"
            >
              Until forever
            </h2>
            <Countdown />
          </div>
        </SectionReveal>

        <SectionReveal
          id="reception"
          className="paper-texture relative px-5 py-20 text-center sm:px-8 sm:py-28"
          labelledBy="reception-heading"
        >
          <div className="mx-auto max-w-5xl">
            <OrnamentalDivider />
            <p className="mt-8 font-sans text-[0.65rem] font-medium tracking-[0.28em] text-sage uppercase">
              The wedding reception
            </p>
            <h2
              id="reception-heading"
              className="mt-4 font-script text-6xl text-primary sm:text-7xl"
            >
              Celebrate with us
            </h2>

            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 border-y border-gold/45 py-2 sm:grid-cols-3">
              <div className="flex flex-col items-center px-6 py-8 sm:border-r sm:border-gold/40">
                <CalendarDays className="mb-4 size-5 text-gold" strokeWidth={1.25} />
                <span className="font-sans text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
                  Day
                </span>
                <p className="mt-2 font-display text-3xl text-foreground">FRIDAY</p>
              </div>
              <div className="flex flex-col items-center border-y border-gold/30 px-6 py-8 sm:border-y-0 sm:border-r sm:border-gold/40">
                <span className="mb-4 font-script text-4xl text-gold" aria-hidden="true">
                  18
                </span>
                <span className="font-sans text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
                  Date
                </span>
                <p className="mt-2 font-display text-3xl text-foreground">18 DECEMBER 2026</p>
              </div>
              <div className="flex flex-col items-center px-6 py-8">
                <Clock3 className="mb-4 size-5 text-gold" strokeWidth={1.25} />
                <span className="font-sans text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">
                  Time
                </span>
                <p className="mt-2 font-display text-2xl text-foreground sm:text-3xl">
                  12:30 PM – 3:30 PM
                </p>
              </div>
            </div>

            <div className="mx-auto mt-12 max-w-2xl">
              <MapPin className="mx-auto size-6 text-rose" strokeWidth={1.25} />
              <p className="mt-5 font-sans text-[0.6rem] font-medium tracking-[0.28em] text-sage uppercase">
                Venue
              </p>
              <h3 className="mt-3 font-display text-4xl font-medium tracking-wide text-foreground sm:text-5xl">
                MAJESTIC AVENUE
              </h3>
              <p className="mt-4 font-display text-xl leading-8 text-muted-foreground">
                Khanapur Road, Udyambag,
                <br />
                Belagavi, Karnataka.
              </p>
              <a
                href="https://maps.app.goo.gl/MZF47KWXZyhvHtGu8"
                target="_blank"
                rel="noreferrer"
                className="button-primary mt-8"
              >
                <Navigation className="size-4" aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal
          id="rsvp"
          className="relative overflow-hidden bg-secondary/55 px-5 py-20 text-center sm:px-8 sm:py-28"
          labelledBy="rsvp-heading"
        >
          <Mandala className="absolute -top-32 -right-32 size-80 text-sage opacity-10" />
          <Mandala className="absolute -bottom-40 -left-32 size-96 text-gold opacity-10" />
          <div className="relative mx-auto max-w-4xl">
            <OrnamentalDivider />
            <p className="mt-8 font-sans text-[0.65rem] font-medium tracking-[0.28em] text-sage uppercase">
              Your presence is our greatest gift
            </p>
            <h2
              id="rsvp-heading"
              className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-tight text-primary italic sm:text-5xl"
            >
              We would be delighted by your presence.
            </h2>
            <RsvpForm />
          </div>
        </SectionReveal>

        <section
          className="relative bg-primary px-5 py-20 text-center text-primary-foreground sm:px-8 sm:py-24"
          aria-labelledby="compliments-heading"
        >
          <div className="mx-auto max-w-3xl">
            <OrnamentalDivider light />
            <p
              id="compliments-heading"
              className="mt-8 font-sans text-[0.62rem] font-medium tracking-[0.28em] text-accent uppercase"
            >
              With best compliments from
            </p>
            <p className="mt-6 font-display text-3xl leading-tight sm:text-4xl">
              Sou. Dr. Diptee & Shri. Ashish M. Saraph
            </p>
            <p className="mt-3 font-display text-xl text-accent italic sm:text-2xl">
              Saraph Family, Relatives & Friends
            </p>
            <div className="mx-auto mt-10 w-fit border border-gold/55 px-6 py-3">
              <p className="font-sans text-[0.65rem] font-medium tracking-[0.18em] uppercase">
                No Presents & Bouquets Please
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-night px-5 py-8 text-center text-primary-foreground">
        <p className="font-script text-4xl text-accent">Rohan & Vaishnavi</p>
        <p className="mt-2 font-sans text-[0.55rem] tracking-[0.25em] uppercase opacity-65">
          18 December 2026 · Belagavi
        </p>
      </footer>
    </div>
  );
}
