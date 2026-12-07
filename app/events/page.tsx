
import Image from "next/image";
import Link from "next/link";

const posterEvents = [

  {
    title: "Navaratri Performances",
    date: "12–18 October | Year to be confirmed",
    description:
      "Navaratri performances by Dr. Rekha Raju and her disciples across Coimbatore, Kanchipuram, Bengaluru, Chennai and Nelamangala. The poster lists performances at Kalyana Ganapathy Temple, Sri Veeranjaneya Swamy Temple and Vitthala Temple.",
    image: "/gallery/navratri.jpeg",
    category: "Navaratri Celebrations",
  },
  {
    title: "Mohiniyattam Kucheri",
    date: "18 October 2026 | 5:30 PM onwards",
    description:
      "A Mohiniyattam performance by Dr. Rekha Raju at Vitthala Devasthanam, Nelamangala, accompanied by Sri Jaidev Menon on vocals, Sri Prithvi Krishna on mridangam and Sri Gopal Venkatramana on veena.",
    image: "/gallery/kucheri.jpeg",
    category: "Classical Dance Performance",
  },


  {
    title: "Bulgarian Dance Workshop",
    date: "14 March — Year to be confirmed",
    description:
      "A Bulgarian dance workshop conducted by Katya Tosheva, founder of Kaya School of Indian Dance, Sofia, Bulgaria. The programme also featured a dance performance by students.",
    image: "/gallery/bulgarian-workshop.png",
    category: "International Dance Workshop",
  },
  {
    title: "Naatya Maalika",
    date: "17 April 2026",
    description:
      "Presented on the occasion of International World Dance Day, featuring Dr. Rekha Raju, Charles Ma, Debasish Pattnaik and Kalaimamani Sangeetha Kabilan.",
    image: "/gallery/naatya-maalika.png",
    category: "World Dance Day",
  },
  {
    title: "Dr. Rekha Raju – Mohiniyattam",
    date: "11 July 2026",
    description:
      "A Mohiniyattam performance by Dr. Rekha Raju with a live music ensemble, presented by USSHAS.",
    image: "/gallery/rekha-usshas-performance.png",
    category: "Classical Dance Performance",
  },
  {
    title: "Janani Dance & Music Festival",
    date: "2 December 2026 | 6:00 PM",
    description:
      "Featuring Bharatanrityam by Karnataka Kalashree Dr. Anuradha Vikranth and Mohiniyattam by Vidushi Smitha Rajan. The festival also presents the Janani Puraskaram to Guru Dr. Rangashree, Artistic Director of Kinkini.",
    image: "/gallery/janani-festival.png",
    category: "Dance & Music Festival",
  },
];

const documentedEvents = [
  {
    year: "2016",
    title: "Cultural Evening Programme",
    date: "1 January 2016",
    description:
      "Bharatanatyam and Mohiniyattam group dance by Nrithya Dhama Temple of Fine Arts at Yavanika State Youth Centre, Bengaluru, in association with ICCR and the Department of Kannada and Culture.",
    source:
      "https://whatshappbangalore.wordpress.com/2015/12/29/every-friday-cultural-evening-programme-bharatanatyam-mohiniyattam-group-dance/",
  },
  {
    year: "2017",
    title: "Natya Seva",
    date: "24 November 2017",
    description:
      "Bharatanatyam recital by Varshini Venkatasubramanian, disciple of Dr. Rekha Raju, at Seva Sadan Auditorium, Bengaluru.",
    source:
      "https://priyalasya.blogspot.com/2017/11/nrithya-dhama-temple-of-fine-arts-natya.html",
  },
  {
    year: "2018",
    title: "Kuchipudi – Sannidha",
    date: "16 September 2018",
    description:
      "A Kuchipudi presentation by D. Sai Krishna as part of the Nrithya Dhama Temple of Fine Arts monthly concert series.",
    source:
      "https://priyalasya.blogspot.com/2018/09/nrithya-dhama-temple-of-fine-arts.html",
  },
  {
    year: "2021–22",
    title: "Education of Culture Through Dance",
    date: "July 2021 – July 2022",
    description:
      "A cultural education initiative documented under Nrithya Dhama Charitable and Educational Trust in Ministry of Culture records.",
    source:
      "https://www.culture.gov.in/files/inline-documents/Minutes_of_44th_meeting_of_CFPGS_28072022.pdf",
  },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#F4EBDD] text-[#292321]">

      {/* HERO */}
      <section className="bg-[#35111C] px-6 py-24 text-center text-[#F4EBDD]">
        <p className="mb-4 text-xs tracking-[0.35em] text-[#D6B46A]">
          NRITHYA DHAMA TEMPLE OF FINE ARTS
        </p>

        <h1 className="font-serif text-4xl md:text-6xl">
          Events & Celebrations
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#EADCC9]">
          A journey of rhythm, tradition and artistic expression.
          Explore workshops, performances, festivals and memorable
          moments from our dance community.
        </p>
      </section>

      {/* EVENT POSTERS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.3em] text-[#A47B3C]">
            CELEBRATING THE ARTS
          </p>

          <h2 className="mt-3 font-serif text-3xl text-[#571C2B] md:text-4xl">
            Events & Performances
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#74685E]">
            Discover dance festivals, workshops and performances
            through our event gallery.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {posterEvents.map((event) => (
            <article
              key={event.title}
              className="overflow-hidden border border-[#D8C6AA] bg-[#FBF8F2] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-[440px] items-center justify-center bg-[#E9DFD0] p-3">
                <Image
                  src={event.image}
                  alt={event.title + " event poster"}
                  width={600}
                  height={850}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A47B3C]">
                  {event.category}
                </p>

                <h3 className="mt-3 font-serif text-2xl text-[#571C2B]">
                  {event.title}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#8A6535]">
                  {event.date}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#74685E]">
                  {event.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* HISTORICAL EVENTS */}
      <section className="bg-[#FBF8F2] px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="text-xs tracking-[0.3em] text-[#A47B3C]">
              OUR DOCUMENTED JOURNEY
            </p>

            <h2 className="mt-3 font-serif text-3xl text-[#571C2B] md:text-4xl">
              A Glimpse Into Our Past
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#74685E]">
              Explore selected historical programmes and cultural
              initiatives associated with Nrithya Dhama.
            </p>
          </div>

          <div className="space-y-8">
            {documentedEvents.map((event) => (
              <article
                key={event.title}
                className="grid gap-5 border-b border-[#D8C6AA] pb-8 md:grid-cols-[120px_1fr]"
              >
                <div>
                  <span className="font-serif text-3xl text-[#B28A45]">
                    {event.year}
                  </span>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A47B3C]">
                    {event.date}
                  </p>

                  <h3 className="mt-2 font-serif text-2xl text-[#571C2B]">
                    {event.title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#74685E]">
                    {event.description}
                  </p>

                  <a
                    href={event.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-semibold text-[#8A6535] underline underline-offset-4"
                  >
                    View reference
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#571C2B] px-6 py-20 text-center text-[#F4EBDD]">
        <p className="text-xs tracking-[0.3em] text-[#D6B46A]">
          BE PART OF OUR JOURNEY
        </p>

        <h2 className="mt-4 font-serif text-3xl md:text-4xl">
          Celebrate the Art of Dance
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-[#EADCC9]">
          For information about performances, workshops and
          cultural activities, get in touch with Nrithya Dhama.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-block bg-[#D6B46A] px-9 py-3 font-semibold text-[#35111C] transition hover:bg-[#F4EBDD]"
        >
          Contact Us
        </Link>
      </section>

    </main>
  );
}
