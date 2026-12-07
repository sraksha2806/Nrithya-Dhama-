
import Link from "next/link";

const rekhaPhoto =
  "https://upload.wikimedia.org/wikipedia/commons/d/dc/Rekha_Raju_DS_2.jpg";

export default function About() {
  return (
    <main className="bg-[#faf8f3] text-[#302923]">

      {/* PROFILE HERO */}
      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="absolute -left-4 -top-4 h-full w-full border border-[#b28a45]" />
            <img
              src={rekhaPhoto}
              alt="Dr. Rekha Raju performing Mohiniyattam"
              className="relative z-10 aspect-[3/4] w-full object-cover object-top"
            />
            <p className="relative z-10 mt-3 text-[10px] leading-5 text-[#74685e]">
              Photograph: Augustus Binu ·
              <a
                href="https://creativecommons.org/licenses/by-sa/3.0/"
                target="_blank"
                rel="noreferrer"
                className="ml-1 underline"
              >
                CC BY-SA 3.0
              </a>
              {" · "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Rekha_Raju_DS_2.jpg"
                target="_blank"
                rel="noreferrer"
                className="underline"
              >
                Source
              </a>
            </p>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#b28a45]">
              Artistic Director
            </p>

            <h1 className="font-serif text-5xl font-normal leading-tight text-[#571c2b] md:text-7xl">
              Dr. Rekha Raju
            </h1>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8b6a36]">
              Classical Dancer · Choreographer · Educator
            </p>

            <div className="my-8 h-px w-20 bg-[#b28a45]" />

            <div className="space-y-5 text-[15px] leading-8 text-[#62564d]">
              <p>
                Dr. Rekha Raju is an Indian classical dance performer,
                choreographer and teacher based in Bengaluru, Karnataka.
                She specialises in Bharatanatyam and Mohiniyattam.
              </p>

              <p>
                Having begun her classical dance journey at an early age,
                she has trained under several distinguished gurus and
                performed at various cultural festivals and institutions
                in India and abroad.
              </p>

              <p>
                As Artistic Director of Nrithya Dhama Temple of Fine Arts,
                she is dedicated to sharing the richness of Indian
                classical dance through performance, teaching and
                artistic exploration.
              </p>
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex bg-[#571c2b] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#8b354b]"
            >
              Connect With Us
            </Link>
          </div>
        </div>
      </section>

      {/* ACADEMY STORY */}
      <section className="bg-[#eee6d9] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20">

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#b28a45]">
              About the Institution
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#571c2b] md:text-5xl">
              Nrithya Dhama
              <br />
              Temple of Fine Arts
            </h2>

            <div className="my-7 h-px w-16 bg-[#b28a45]" />
          </div>

          <div className="space-y-5 text-sm leading-8 text-[#62564d]">
            <p>
              Nrithya Dhama Temple of Fine Arts is devoted to the
              teaching and appreciation of Indian classical dance.
              The academy provides a space for students to explore
              traditional art forms through dedicated learning
              and artistic practice.
            </p>

            <p>
              With Bharatanatyam and Mohiniyattam as its principal
              dance disciplines, the institution encourages learners
              to develop discipline, confidence and an appreciation
              for India's cultural heritage.
            </p>

            <p>
              Students aged six years and above are welcome to
              begin their journey in classical dance.
            </p>
          </div>
        </div>
      </section>

      {/* ARTISTIC PHILOSOPHY */}
      <section className="bg-[#571c2b] px-6 py-20 text-center text-[#f4ebdd] md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-7 text-xs font-bold uppercase tracking-[0.3em] text-[#d6b46a]">
            Our Philosophy
          </p>

          <h2 className="font-serif text-3xl font-normal leading-relaxed md:text-5xl">
            "Tradition is not merely preserved.
            <br className="hidden md:block" />
            It is experienced, practised and passed on."
          </h2>

          <div className="mx-auto mt-9 h-px w-16 bg-[#d6b46a]" />

          <p className="mt-7 text-sm leading-8 text-[#f4ebdd]/75">
            We believe that classical dance is a living expression
            of culture, discipline and creativity.
          </p>
        </div>
      </section>

      {/* DANCE FORMS */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#b28a45]">
              Our Disciplines
            </p>

            <h2 className="font-serif text-4xl text-[#571c2b] md:text-5xl">
              The Art of Classical Dance
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            <article className="border border-[#dfd3c1] bg-white p-9 md:p-12">
              <span className="text-xs tracking-[0.25em] text-[#b28a45]">
                01 · CLASSICAL DANCE
              </span>

              <h3 className="mt-6 font-serif text-4xl text-[#571c2b]">
                Bharatanatyam
              </h3>

              <div className="my-6 h-px w-14 bg-[#b28a45]" />

              <p className="text-sm leading-8 text-[#62564d]">
                A celebrated Indian classical dance tradition
                combining rhythmic movement, expressive storytelling
                and intricate technique.
              </p>

              <Link
                href="/programmes"
                className="mt-8 inline-block text-xs font-bold uppercase tracking-widest text-[#571c2b] hover:text-[#b28a45]"
              >
                Explore Programme →
              </Link>
            </article>

            <article className="border border-[#dfd3c1] bg-white p-9 md:p-12">
              <span className="text-xs tracking-[0.25em] text-[#b28a45]">
                02 · CLASSICAL DANCE
              </span>

              <h3 className="mt-6 font-serif text-4xl text-[#571c2b]">
                Mohiniyattam
              </h3>

              <div className="my-6 h-px w-14 bg-[#b28a45]" />

              <p className="text-sm leading-8 text-[#62564d]">
                The graceful classical dance tradition of Kerala,
                recognised for its lyrical movements, subtle
                expressions and distinctive aesthetic.
              </p>

              <Link
                href="/programmes"
                className="mt-8 inline-block text-xs font-bold uppercase tracking-widest text-[#571c2b] hover:text-[#b28a45]"
              >
                Explore Programme →
              </Link>
            </article>

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#eee6d9] px-6 py-20 text-center md:py-24">
        <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-[#b28a45]">
          Your Journey Begins Here
        </p>

        <h2 className="font-serif text-4xl text-[#571c2b] md:text-5xl">
          Discover the World of Nrithya Dhama
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#62564d]">
          Learn more about our dance programmes and take
          your first step into the world of Indian classical dance.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/admissions" className="bg-[#571c2b] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#8b354b]">
            Admissions
          </Link>

          <Link href="/contact" className="border border-[#571c2b] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#571c2b] hover:bg-[#571c2b] hover:text-white">
            Contact
          </Link>
        </div>
      </section>

    </main>
  );
}

