
"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  sender: "bot" | "user";
  text: string;
};

const faqs = [
  {
    category: "About the Academy",
    question: "What is Nrithya Dhama?",
    answer:
      "Nrithya Dhama Temple of Fine Arts is a dance academy offering training in Indian classical dance forms, with an emphasis on Bharatanatyam and Mohiniyattam.",
    keywords: ["academy", "about", "nrithya dhama", "what is"],
  },
  {
    category: "About the Academy",
    question: "Who is the Artistic Director?",
    answer:
      "The academy is led by Artistic Director Dr. Rekha Raju, a classical dancer and educator.",
    keywords: ["rekha", "director", "teacher", "head", "who leads"],
  },
  {
    category: "Dance Programmes",
    question: "What dance forms are taught?",
    answer:
      "Nrithya Dhama offers training in Bharatanatyam and Mohiniyattam.",
    keywords: ["dance forms", "dance styles", "bharatanatyam", "mohiniyattam"],
  },
  {
    category: "Dance Programmes",
    question: "What is Bharatanatyam?",
    answer:
      "Bharatanatyam is a classical Indian dance form known for expressive storytelling, rhythmic footwork, graceful movements and traditional compositions.",
    keywords: ["bharatanatyam meaning", "about bharatanatyam"],
  },
  {
    category: "Dance Programmes",
    question: "What is Mohiniyattam?",
    answer:
      "Mohiniyattam is a classical dance form from Kerala, known for its graceful movements and expressive storytelling.",
    keywords: ["mohiniyattam meaning", "about mohiniyattam"],
  },
  {
    category: "Admissions",
    question: "What is the minimum age to join?",
    answer:
      "Students can join from 6 years onwards. There is no upper age limit.",
    keywords: ["age", "minimum age", "children", "kids", "age limit"],
  },
  {
    category: "Admissions",
    question: "Can adults join the academy?",
    answer:
      "Yes! Adults are welcome to join. There is no upper age restriction.",
    keywords: ["adult", "adults", "grown up", "older students"],
  },
  {
    category: "Admissions",
    question: "Are beginners welcome?",
    answer:
      "For information about beginner admissions and suitable batches, please contact the academy at +91 97413 82911.",
    keywords: ["beginner", "beginners", "new learner", "starting"],
  },
  {
    category: "Admissions",
    question: "Are different learning levels available?",
    answer:
      "The academy's current level structure is yet to be confirmed. Please contact the academy for details.",
    keywords: ["levels", "level", "grades", "stages"],
  },
  {
    category: "Admissions",
    question: "Is a trial class available?",
    answer:
      "Trial classes are currently not available.",
    keywords: ["trial", "demo", "demo class", "sample class"],
  },
  {
    category: "Fees",
    question: "What is the monthly fee?",
    answer:
      "The monthly class fee is ₹2,500.",
    keywords: ["monthly fee", "monthly fees", "tuition", "per month", "2500"],
  },
  {
    category: "Fees",
    question: "What is the admission fee?",
    answer:
      "The admission fee is ₹1,000.",
    keywords: ["admission fee", "registration fee", "joining fee", "1000"],
  },
  {
    category: "Fees",
    question: "What are the total fees?",
    answer:
      "The monthly fee is ₹2,500 and the admission fee is ₹1,000. Please contact the academy to confirm any additional charges, if applicable.",
    keywords: ["total fees", "cost", "charges", "how much"],
  },
  {
    category: "Class Timings",
    question: "What are Thursday class timings?",
    answer:
      "Thursday – Bharatanatyam\n5:30 PM – 6:15 PM.",
    keywords: ["thursday", "Thursday timings"],
  },
  {
    category: "Class Timings",
    question: "What are Friday class timings?",
    answer:
      "Friday – Mohiniyattam\n6:30 PM – 7:00 PM.",
    keywords: ["friday", "Friday timings"],
  },
  {
    category: "Class Timings",
    question: "What are Saturday class timings?",
    answer:
      "Saturday – Bharatanatyam\n\nBatch 1: 4:15 PM – 5:00 PM\nBatch 2: 5:00 PM – 5:45 PM.",
    keywords: ["saturday", "Saturday timings", "weekend"],
  },
  {
    category: "Class Timings",
    question: "What are Sunday class timings?",
    answer:
      "Sunday – Bharatanatyam\n\nBatch 1: 10:00 AM – 10:45 AM\nBatch 2: 10:45 AM – 11:30 AM.",
    keywords: ["sunday", "Sunday timings"],
  },
  {
    category: "Class Timings",
    question: "Which days are classes conducted?",
    answer:
      "Classes are conducted from Thursday to Sunday:\n\nThursday – Bharatanatyam\nFriday – Mohiniyattam\nSaturday – Bharatanatyam\nSunday – Bharatanatyam.",
    keywords: ["days", "class days", "weekly schedule", "schedule"],
  },
  {
    category: "Class Timings",
    question: "Are there evening classes?",
    answer:
      "Yes. Thursday, Friday and Saturday batches have evening timings. Please refer to the respective batch timings for details.",
    keywords: ["evening", "after school", "evening classes"],
  },
  {
    category: "Contact",
    question: "Where is the academy located?",
    answer:
      "Nrithya Dhama is located at:\n\n4th B Main Road, near Maple Suites Service Apartments, HBR Layout 4th Block, Bengaluru, Karnataka 560043.",
    keywords: ["address", "location", "where", "directions", "place"],
  },
  {
    category: "Contact",
    question: "What is the contact number?",
    answer:
      "You can contact Nrithya Dhama at +91 97413 82911.",
    keywords: ["phone", "number", "call", "mobile", "contact number"],
  },
  {
    category: "Contact",
    question: "What is the email address?",
    answer:
      "You can email the academy at nrithyadhama1010@gmail.com.",
    keywords: ["email", "mail", "email address"],
  },
  {
    category: "Contact",
    question: "How can I enquire about admission?",
    answer:
      "For admission enquiries, call +91 97413 82911 or email nrithyadhama1010@gmail.com.",
    keywords: ["admission enquiry", "enquire", "enquiry", "join", "apply"],
  },
];

const categories = [
  "All",
  "About the Academy",
  "Dance Programmes",
  "Admissions",
  "Fees",
  "Class Timings",
  "Contact",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Namaste! Welcome to Nrithya Dhama Temple of Fine Arts. 🌸\n\nI'm your virtual assistant. I can help you with dance programmes, admissions, fees, class schedules and more.\n\nWhat would you like to know?",
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  function findAnswer(question: string) {
    const normalise = (value: string) =>
      value.toLowerCase().replace(/[^\w\s]/g, " ").replace(/\s+/g, " ").trim();

    const query = normalise(question);

    const exact = faqs.find(
      (faq) =>
        normalise(faq.question) === query ||
        faq.keywords.some((keyword) => normalise(keyword) === query)
    );

    if (exact) return exact.answer;

    const words = query.split(" ").filter((word) => word.length > 2);

    const scored = faqs.map((faq) => {
      const searchable = normalise(
        faq.question + " " + faq.keywords.join(" ")
      );

      const score = words.reduce(
        (total, word) =>
          total + (searchable.includes(word) ? 1 : 0),
        0
      );

      return { faq, score };
    });

    scored.sort((a, b) => b.score - a.score);

    if (scored[0]?.score > 0) {
      return scored[0].faq.answer;
    }

    return "I'm sorry, I couldn't find an exact answer to that question.\n\nPlease contact Nrithya Dhama directly:\n📞 +91 97413 82911\n✉️ nrithyadhama1010@gmail.com";
  }

  function sendMessage(text: string) {
    const question = text.trim();
    if (!question) return;

    const answer = findAnswer(question);

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: question },
      { sender: "bot", text: answer },
    ]);

    setInput("");
  }

  function clearChat() {
    setMessages([
      {
        sender: "bot",
        text: "Namaste! Welcome back to Nrithya Dhama. 🌸\n\nHow can I help you today?",
      },
    ]);
  }

  const visibleFaqs =
    activeCategory === "All"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  return (
    <div className="fixed bottom-5 right-5 z-[100] font-sans">
      {isOpen && (
        <section
          className="mb-4 flex h-[min(680px,calc(100dvh-110px))] w-[min(460px,calc(100vw-28px))] flex-col overflow-hidden rounded-3xl border border-[#d6b46a] bg-[#fbf8f2] shadow-2xl"
          aria-label="Nrithya Dhama virtual assistant"
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-[#571c2b] px-5 py-5 text-[#f4ebdd]">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d6b46a] bg-[#713346] text-2xl">
                🪷
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  Nrithya Dhama
                </h3>
                <p className="text-xs text-[#d6b46a]">
                  Virtual Assistant · Online
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={clearChat}
                className="rounded-lg px-2 py-2 text-xs text-[#f4ebdd] hover:bg-white/10"
                title="Clear conversation"
              >
                ↻ Reset
              </button>

              <button
                onClick={() => setIsOpen(false)}
                className="text-3xl leading-none text-[#f4ebdd] hover:text-[#d6b46a]"
                aria-label="Close chatbot"
              >
                ×
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    message.sender === "user"
                      ? "rounded-br-sm bg-[#571c2b] text-white"
                      : "rounded-bl-sm border border-[#e3d7c5] bg-[#eee6d9] text-[#292321]"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* Suggested questions */}
            {messages.length <= 1 && (
              <div className="pt-2">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#74685e]">
                  Explore your questions
                </p>

                <div className="mb-3 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`rounded-full border px-3 py-2 text-xs transition ${
                        activeCategory === category
                          ? "border-[#571c2b] bg-[#571c2b] text-white"
                          : "border-[#d6b46a] bg-white text-[#571c2b] hover:bg-[#eee6d9]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="space-y-2">
                  {visibleFaqs.map((faq) => (
                    <button
                      key={faq.question}
                      onClick={() => sendMessage(faq.question)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#e3d7c5] bg-white px-4 py-3 text-left text-sm text-[#571c2b] transition hover:border-[#b28a45] hover:bg-[#f5eddf]"
                    >
                      <span>{faq.question}</span>
                      <span className="text-lg text-[#b28a45]">›</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.length > 1 && (
              <div className="pt-1">
                <button
                  onClick={() => {
                    setMessages((previous) => [
                      ...previous,
                      {
                        sender: "bot",
                        text: "What else would you like to know? You can ask about programmes, fees, admissions, class timings or contact details.",
                      },
                    ]);
                  }}
                  className="rounded-full border border-[#d6b46a] px-4 py-2 text-xs text-[#571c2b] hover:bg-[#eee6d9]"
                >
                  + Ask another question
                </button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
              inputRef.current?.focus();
            }}
            className="border-t border-[#e3d7c5] bg-white p-4"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[#d6b46a] bg-[#fbf8f2] p-2 focus-within:ring-2 focus-within:ring-[#b28a45]">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask me anything..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#292321] outline-none"
                aria-label="Type your question"
              />

              <button
                type="submit"
                disabled={!input.trim()}
                className="rounded-lg bg-[#571c2b] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#713346] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Send ➤
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-[#8a7d70]">
              Nrithya Dhama · Temple of Fine Arts
            </p>
          </form>
        </section>
      )}

      {/* Floating chat button */}
      <button
        onClick={() => setIsOpen((previous) => !previous)}
        className="ml-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d6b46a] bg-[#571c2b] text-3xl text-white shadow-xl transition hover:scale-105 hover:bg-[#713346]"
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? "×" : "💬"}
      </button>
    </div>
  );
}
