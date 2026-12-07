
import Link from "next/link";

const danceForms = [
  {
    number: "01",
    title: "Bharatanatyam",
    description:
      "Discover the beauty of rhythm, expressive storytelling and intricate movements through one of India's celebrated classical dance traditions.",
  },
  {
    number: "02",
    title: "Mohiniyattam",
    description:
      "Explore the lyrical grace, gentle movements and expressive storytelling of Kerala's distinctive classical dance tradition.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#faf8f3] text-[#302923]">

      {/* HERO */}
      <section
        className="relative flex min-h-[680px] items-center bg-[#35111c] bg-cover bg-center px-6 py-24 md:min-h-[760px] md:px-16"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(38,12,21,0.92) 0%, rgba(38,12,21,0.72) 48%, rgba(38,12,21,0.22) 100%), url('/gallery/home-hero.png')",
        }}
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <div className="max-w-3xl">

            <p className="mb-7 text-xs font-bold uppercase tracking-[0.35em] text-[#d6b46a]">
              Nrithya Dhama · Temple of Fine Arts
            </p>

            <h1 className="font-serif text-5xl font-normal leading-[1.13] text-[#faf5ec] md:text-7xl lg:text-8xl">
              School of
              <br />
              Classical Dance
            </h1>

            <div className="my-8 h-px w-20 bg-[#d6b46a]" />

            <p className="max-w-xl text-base leading-8 text-[#f4ebdd]/85 md:text-lg">
              A journey into the timeless traditions of Indian
              classical dance through learning, artistic expression
              and cultural heritage.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/admissions"
                className="bg-[#d6b46a] px-8 py-4 text-xs font-bold uppercase tracking-[0.17em] text-[#35111c] transition hover:bg-[#f4ebdd]"
              >
                Begin Your Journey
              </Link>

              <Link
                href="/about"
                className="border border-[#f4ebdd]/70 px-8 py-4 text-xs font-bold uppercase tracking-[0.17em] text-[#f4ebdd] transition hover:bg-[#f4ebdd] hover:text-[#35111c]"
              >
                Discover Our Story
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-7">
              <div>
                <p className="font-serif text-2xl text-[#d6b46a]">01</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Bharatanatyam
                </p>
              </div>

              <div>
                <p className="font-serif text-2xl text-[#d6b46a]">02</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Mohiniyattam
                </p>
              </div>

              <div>
                <p className="font-serif text-2xl text-[#d6b46a]">06+</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/70">
                  Starting Age
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#b28a45]">
              Welcome to Nrithya Dhama
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#571c2b] md:text-6xl">
              The Art of
              <br />
              Indian Classical Dance
            </h2>

            <div className="my-8 h-px w-16 bg-[#b28a45]" />

            <p className="text-sm leading-8 text-[#62564d] md:text-base">
              Nrithya Dhama Temple of Fine Arts is dedicated to
              nurturing the rich traditions of Indian classical
              dance.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#62564d] md:text-base">
              Through dedicated training in Bharatanatyam and
              Mohiniyattam, we encourage students to discover
              the beauty of movement, rhythm, expression and
              artistic discipline.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex border border-[#571c2b] px-7 py-4 text-xs font-bold uppercase tracking-widest text-[#571c2b] transition hover:bg-[#571c2b] hover:text-white"
            >
              About Our Academy →
            </Link>
          </div>

          {/* TEDx PHOTOGRAPH */}
          <div className="relative min-h-[360px] overflow-hidden border border-[#b28a45] bg-[#eee6d9] md:min-h-[460px]">
            <img
              src="/gallery/welcome-photo.png"
              alt="Dr. Rekha Raju speaking at TEDx NITK Surathkal"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>

        </div>
      </section>

      {/* ARTISTIC DIRECTOR */}
      <section className="bg-[#eee6d9] px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20">

          {/* DR REKHA RAJU PORTRAIT */}
          <div className="flex justify-center">
            <div className="w-full max-w-[360px] border border-[#b28a45] p-3">
              <img
                src="/gallery/rekha-portrait.png"
                alt="Dr. Rekha Raju in classical dance attire"
                className="h-[380px] w-full object-cover object-top"
              />
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#b28a45]">
              Artistic Leadership
            </p>

            <h2 className="font-serif text-4xl text-[#571c2b] md:text-5xl">
              Dr. Rekha Raju
            </h2>

            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-[#8b6a36]">
              Artistic Director
            </p>

            <div className="my-7 h-px w-16 bg-[#b28a45]" />

            <p className="text-sm leading-8 text-[#62564d]">
              A classical dancer, choreographer and dance educator,
              Dr. Rekha Raju is associated with the traditions of
              Bharatanatyam and Mohiniyattam.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#62564d]">
              Through her artistic practice and teaching, she
              contributes to the appreciation and transmission
              of Indian classical dance.
            </p>

           <a
  href="https://en.wikipedia.org/wiki/Rekha_Raju"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-block text-xs font-bold uppercase tracking-widest text-[#571c2b] hover:text-[#b28a45]"
>
  Read Her Story →
</a>
          </div>

        </div>
      </section>

      {/* DANCE PROGRAMMES */}
      <section className="bg-[#571c2b] px-6 py-20 text-[#f4ebdd] md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#d6b46a]">
              Our Disciplines
            </p>

            <h2 className="font-serif text-4xl md:text-6xl">
              Our Dance Programmes
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#f4ebdd]/75">
              Experience the distinctive traditions of Indian
              classical dance through dedicated learning and
              artistic practice.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            {danceForms.map((dance) => (
              <article
                key={dance.number}
                className="border border-[#d6b46a]/50 p-9 transition hover:border-[#d6b46a] hover:bg-white/[0.04] md:p-12"
              >
                <p className="text-xs tracking-[0.25em] text-[#d6b46a]">
                  {dance.number} · CLASSICAL DANCE
                </p>

                <h3 className="mt-7 font-serif text-4xl md:text-5xl">
                  {dance.title}
                </h3>

                <div className="my-7 h-px w-14 bg-[#d6b46a]" />

                <p className="text-sm leading-8 text-[#f4ebdd]/80">
                  {dance.description}
                </p>

                <Link
                  href="/programmes"
                  className="mt-9 inline-block text-xs font-bold uppercase tracking-widest text-[#d6b46a] hover:text-white"
                >
                  Explore Programme →
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* TRAINING */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-6xl text-center">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#b28a45]">
            The Learning Experience
          </p>

          <h2 className="font-serif text-4xl text-[#571c2b] md:text-6xl">
            Learn. Practise. Express.
          </h2>

          <div className="mx-auto my-8 h-px w-16 bg-[#b28a45]" />

          <p className="mx-auto max-w-3xl text-sm leading-8 text-[#62564d] md:text-base">
            Classical dance is a journey of patience, discipline
            and artistic discovery. At Nrithya Dhama, students
            have the opportunity to explore the techniques and
            expressive traditions of Bharatanatyam and Mohiniyattam.
          </p>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">

            <div className="border-t-2 border-[#b28a45] bg-[#faf8f3] p-7">
              <p className="font-serif text-3xl text-[#571c2b]">01</p>
              <h3 className="mt-5 font-serif text-2xl text-[#571c2b]">
                Technique
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#74685e]">
                Develop an understanding of classical movements,
                posture and dance vocabulary.
              </p>
            </div>

            <div className="border-t-2 border-[#b28a45] bg-[#faf8f3] p-7">
              <p className="font-serif text-3xl text-[#571c2b]">02</p>
              <h3 className="mt-5 font-serif text-2xl text-[#571c2b]">
                Rhythm
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#74685e]">
                Explore the relationship between movement,
                rhythm and musical expression.
              </p>
            </div>

            <div className="border-t-2 border-[#b28a45] bg-[#faf8f3] p-7">
              <p className="font-serif text-3xl text-[#571c2b]">03</p>
              <h3 className="mt-5 font-serif text-2xl text-[#571c2b]">
                Expression
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#74685e]">
                Appreciate the storytelling and expressive
                language of Indian classical dance.
              </p>
            </div>

          </div>

          <Link
            href="/programmes"
            className="mt-12 inline-flex bg-[#571c2b] px-8 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#713346]"
          >
            View Class Programmes
          </Link>

        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-[#eee6d9] px-6 py-20 text-center md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl">

          <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#b28a45]">
            Moments of Expression
          </p>

          <h2 className="font-serif text-4xl text-[#571c2b] md:text-5xl">
            Dance. Culture. Celebration.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#62564d]">
            Every performance reflects dedication, artistic
            expression and a connection with our classical
            dance traditions.
          </p>

          <Link
            href="/gallery"
            className="mt-9 inline-flex border border-[#571c2b] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#571c2b] transition hover:bg-[#571c2b] hover:text-white"
          >
            Explore Our Gallery →
          </Link>

        </div>
      </section>

      {/* FINAL CONTACT SECTION */}
      <section className="bg-[#35111c] px-6 py-24 text-center text-[#f4ebdd] md:py-32">
        <div className="mx-auto max-w-4xl">

          <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#d6b46a]">
            Begin Your Journey
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            Discover the Beauty
            <br />
            of Classical Dance
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-[#f4ebdd]/75">
            Take your first step into the world of Bharatanatyam
            and Mohiniyattam with Nrithya Dhama Temple of Fine Arts.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="bg-[#d6b46a] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#35111c] hover:bg-[#f4ebdd]"
            >
              Admissions
            </Link>

            <Link
              href="/contact"
              className="border border-[#d6b46a] px-8 py-4 text-xs font-bold uppercase tracking-widest text-[#d6b46a] hover:bg-[#d6b46a] hover:text-[#35111c]"
            >
              Contact Us
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
