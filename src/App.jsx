import React, { useEffect, useMemo, useState } from "react";
import { Heart, Calendar, Camera, MapPin, Music, Sparkles, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

// DATA
const NAMA_KAMU = "Rafif Rizqi Ramadhan";
const NAMA_DIA = "Audreyelle Febyari";
const TANGGAL_MULAI = "2025-09-25";

// THEME
const THEME = {
  accent: "from-pink-500 via-rose-500 to-red-500",
  textAccent: "text-rose-600",
  softBg: "bg-rose-50",
};

// PASSWORD GATE + SLIDESHOW
export default function App() {
  const SITE_PASSWORD = "25 09 25";

  const PWD_BG = [
    "https://i.imgur.com/mdUdopC.jpg",
    "https://i.imgur.com/6dr6OQU.jpg",
    "https://i.imgur.com/B3y0Yep.jpg",
    "https://i.imgur.com/qoxVLl6.jpg",
    "https://i.imgur.com/5PliO3c.jpg",
  ];

  const [entered, setEntered] = useState("");
  const [unlocked, setUnlocked] = useState(() => localStorage.getItem("kenangan_unlocked") === "1");
  const [errorMsg, setErrorMsg] = useState("");
  const [bgIdx, setBgIdx] = useState(0);

  useEffect(() => {
    if (unlocked) localStorage.setItem("kenangan_unlocked", "1");
  }, [unlocked]);

  useEffect(() => {
    if (!unlocked && PWD_BG.length > 1) {
      const t = setInterval(() => setBgIdx((i) => (i + 1) % PWD_BG.length), 4000);
      return () => clearInterval(t);
    }
  }, [unlocked]);

  const tryUnlock = (e) => {
    if (e) e.preventDefault();
    if (entered === SITE_PASSWORD) {
      setUnlocked(true);
      setErrorMsg("");
    } else {
      setErrorMsg("Wrong password — try again.");
    }
  };

  if (!unlocked) {
    return (
      <div className="fixed inset-0 z-50">
        {/* slideshow background */}
        <div className="absolute inset-0 overflow-hidden">
          {PWD_BG.length > 0 ? (
            PWD_BG.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="bg"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === bgIdx ? 'opacity-100' : 'opacity-0'}`}
                loading="lazy"
              />
            ))
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-pink-300 to-rose-300"/>
          )}
          <div className="absolute inset-0 bg-black/40"/>
        </div>

        {/* login card */}
        <div className="relative z-10 min-h-full flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white/90 backdrop-blur rounded-2xl p-6 shadow-lg border border-pink-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center">🎀</div>
              <div>
                <div className="font-semibold">Private Page</div>
                <div className="text-xs text-neutral-500">Enter the password to open this page.</div>
              </div>
            </div>
            <form onSubmit={tryUnlock}>
              <input
                type="password"
                value={entered}
                onChange={(e) => setEntered(e.target.value)}
                placeholder="Enter password"
                className="w-full border border-pink-200 rounded-xl px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
              {errorMsg && <div className="text-sm text-red-500 mb-2">{errorMsg}</div>}
              <div className="flex gap-3">
                <button type="submit" className="flex-1 px-4 py-2 rounded-2xl bg-pink-600 text-white">Open</button>
                <button type="button" onClick={() => { setEntered(""); setErrorMsg(""); }} className="px-4 py-2 rounded-2xl border border-pink-200">Reset</button>
              </div>
              <div className="text-xs text-neutral-100 mt-3 text-center select-none">Hint: the date we made it official 💗</div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Anniversary fixed message (25 Oct 2025)
  const today = new Date();
  const showAnniversary = today.getFullYear() === 2025 && today.getMonth() === 9 && today.getDate() === 25;

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50/40 text-neutral-800">
      <MainPage />
      {showAnniversary && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg text-lg font-medium"
        >
          Happy anniversary, sayang 💖
        </motion.div>
      )}
    </div>
  );
}

// UTIL
function useDaysTogether(startISO) {
  return useMemo(() => {
    const start = new Date(startISO + "T00:00:00");
    const today = new Date();
    const diff = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(diff, 0);
  }, [startISO]);
}

// SMALL COMPONENTS
const Badge = ({ children }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${THEME.softBg} ${THEME.textAccent}`}>
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl shadow-sm border border-neutral-200 bg-white ${className}`}>{children}</div>
);

const Section = ({ id, title, icon }) => (
  <section id={id} className="scroll-mt-24">
    <div className="flex items-center gap-2 mb-4">
      <div className="p-2 rounded-xl bg-white shadow-sm border border-neutral-200">{icon}</div>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h2>
    </div>
  </section>
);

// GALLERY + TIMELINE DATA
const GALERI = [
  { src: "https://i.imgur.com/mdUdopC.jpg", alt: "Gym together" },
  { src: "https://i.imgur.com/6dr6OQU.jpg", alt: "First photobooth try" },
  { src: "https://i.imgur.com/B3y0Yep.jpg", alt: "First real date" },
  { src: "https://i.imgur.com/qoxVLl6.jpg", alt: "First mall day in Jakarta" },
  { src: "https://i.imgur.com/5PliO3c.jpg", alt: "Last before LDR" },
];

const TIMELINE = [
  { tanggal: "", judul: "Gym Together — Our First Workout as a Couple", deskripsi: "It wasn’t just another workout — it was the first one where we could finally call each other ours.", lokasi: "Bandung Gym", foto: GALERI[0] },
  { tanggal: "", judul: "First Time in a Photobooth", deskripsi: "We didn’t know what poses to do, but somehow every shot looked perfect — maybe because it was us.", lokasi: "Bandung", foto: GALERI[1] },
  { tanggal: "", judul: "Our First Real Date Night", deskripsi: "It felt simple, yet everything about that night made sense — the laughter, the food, and you across the table.", lokasi: "Our favorite café", foto: GALERI[2] },
  { tanggal: "", judul: "First Mall Day in Jakarta", deskripsi: "Matching hats, endless aisles, and that moment when we realized even shopping felt special together.", lokasi: "Jakarta Mall", foto: GALERI[3] },
  { tanggal: "", judul: "The Last Picture Before the Distance", deskripsi: "We smiled like nothing would change, but deep down, we already missed what hadn’t even gone away yet.", lokasi: "Bandung", foto: GALERI[4] },
];

// MAIN PAGE
function MainPage() {
  const days = useDaysTogether(TANGGAL_MULAI);
  const KUTIPAN = [
    "Love looks quiet from the outside, but it changes everything on the inside.",
    "We didn’t plan this story — we just kept choosing each other.",
    "Of all the places I’ve been, next to you feels most like home.",
  ];

  const [quoteIdx, setQuoteIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setQuoteIdx((q) => (q + 1) % KUTIPAN.length), 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-rose-50/40 text-neutral-800">
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-neutral-200">
        <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <a href="#home" className="font-semibold">{NAMA_KAMU} & {NAMA_DIA}</a>
          <div className="hidden sm:flex gap-4 text-sm">
            <a className="hover:opacity-80" href="#timeline">Our Story</a>
            <a className="hover:opacity-80" href="#galeri">Gallery</a>
            <a className="hover:opacity-80" href="#musik">Music</a>
            <a className="hover:opacity-80" href="#pesan">Notes</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="max-w-5xl mx-auto px-4 pt-10 pb-12">
        <Card className="overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-6 sm:p-10 flex flex-col justify-center gap-5">
              <Badge><Heart className="w-4 h-4"/> Since {new Date(TANGGAL_MULAI).toLocaleDateString()}</Badge>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              >
                {NAMA_KAMU} <span className={`bg-clip-text text-transparent bg-gradient-to-r ${THEME.accent}`}>&</span> {NAMA_DIA}
              </motion.h1>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                A small place to keep our footprints — photos, stories, and all the simple things
                that make us choose each other, day after day.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="#timeline" className="px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium hover:opacity-90">See Memories</a>
                <a href="#galeri" className="px-4 py-2 rounded-xl border border-neutral-300 text-sm font-medium hover:bg-white">Open Gallery</a>
              </div>
              <div className="pt-1 text-sm text-neutral-600">About <span className="font-semibold">{days}</span> days together 🗓️</div>
            </div>
            <div className="relative min-h-[240px]">
              <div className={`absolute inset-0 bg-gradient-to-br ${THEME.accent} opacity-10`} />
              <img
                src={GALERI[0]?.src}
                alt={GALERI[0]?.alt || "photo"}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* QUOTE ROTATOR */}
      <section className="max-w-5xl mx-auto px-4 pb-6">
        <Card className="p-6 sm:p-8 flex items-center justify-between gap-4">
          <div className="text-sm sm:text-base italic">“{KUTIPAN[quoteIdx]}”</div>
          <Sparkles className={`min-w-6 min-h-6 ${THEME.textAccent}`} />
        </Card>
      </section>

      {/* TIMELINE */}
      <section id="timeline" className="max-w-5xl mx-auto px-4 pb-12">
        <Section id="timeline-title" title="Our Story" icon={<Calendar className={THEME.textAccent} />} />
        <div className="relative pl-4 sm:pl-8">
          <div className="absolute left-2 sm:left-4 top-0 bottom-0 w-0.5 bg-rose-200" />
          <div className="space-y-5">
            {TIMELINE.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
              >
                <Card className="p-5 sm:p-6 relative">
                  <div className="absolute -left-2 sm:-left-3 top-6 w-3 h-3 rounded-full bg-rose-500 shadow" />
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-600">
                    {t.tanggal && !isNaN(new Date(t.tanggal).getTime()) && (
                      <span>{new Date(t.tanggal).toLocaleDateString()}</span>
                    )}
                    {t.lokasi && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {t.lokasi}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mt-1">{t.judul}</h3>
                  <p className="text-sm text-neutral-700 mt-1 leading-relaxed">{t.deskripsi}</p>
                  {t.foto && (
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-3">
                      <img src={t.foto.src} alt={t.foto.alt} className="w-full h-56 sm:h-64 object-cover rounded-xl border border-neutral-200" loading="lazy"/>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="galeri" className="max-w-5xl mx-auto px-4 pb-12">
        <Section id="galeri-title" title="Gallery" icon={<Camera className={THEME.textAccent} />} />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3">
          {GALERI.map((g, i) => (
            <motion.figure key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              <img src={g.src} alt={g.alt} className="w-full h-40 sm:h-48 md:h-52 object-cover rounded-xl border border-neutral-200" loading="lazy" />
              <figcaption className="sr-only">{g.alt}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* MUSIC */}
      <section id="musik" className="max-w-5xl mx-auto px-4 pb-12">
        <Section id="musik-title" title="Playlist" icon={<Music className={THEME.textAccent} />} />
        <Card className="overflow-hidden">
          <div className="aspect-video">
            <iframe
              title="Playlist"
              src="https://open.spotify.com/embed/playlist/37i9dQZF1DXcBWIGoYBM5M"
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          </div>
        </Card>
      </section>

      {/* NOTES (Guestbook) */}
      <section id="pesan" className="max-w-5xl mx-auto px-4 pb-16">
        <Section id="pesan-title" title="Notes For Us" icon={<MessageCircle className={THEME.textAccent} />} />
        <Card className="p-5 sm:p-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <Guestbook />
            <Why />
          </div>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white/70">
        <div className="max-w-5xl mx-auto px-4 py-8 text-sm text-neutral-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            Made with <span className={THEME.textAccent}>❤</span> by {NAMA_KAMU} for {NAMA_DIA}
          </div>
          <div className="flex items-center gap-2">
            <Badge>
              <Calendar className="w-4 h-4"/> ~{useDaysTogether(TANGGAL_MULAI)} days together
            </Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Guestbook + Why components
function Guestbook() {
  const [guest, setGuest] = useState(() => {
    try { return JSON.parse(localStorage.getItem("guestbook") || "[]"); } catch { return []; }
  });
  const [namaInput, setNamaInput] = useState("");
  const [pesanInput, setPesanInput] = useState("");

  function saveGuestbook(name, message) {
    const payload = { name, message, ts: Date.now() };
    const old = guest;
    const next = [payload, ...old].slice(0, 50);
    localStorage.setItem("guestbook", JSON.stringify(next));
    setGuest(next);
  }

  return (
    <div className="sm:col-span-2">
      <label className="block text-sm font-medium mb-1">Name</label>
      <input
        value={namaInput}
        onChange={(e) => setNamaInput(e.target.value)}
        placeholder="Your name"
        className="w-full border border-neutral-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
      />
      <label className="block text-sm font-medium mt-3 mb-1">Message</label>
      <textarea
        value={pesanInput}
        onChange={(e) => setPesanInput(e.target.value)}
        placeholder="Write a sweet note…"
        className="w-full border border-neutral-300 rounded-xl px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-rose-300"
      />
      <button
        onClick={() => {
          if (!namaInput.trim() || !pesanInput.trim()) return;
          saveGuestbook(namaInput.trim(), pesanInput.trim());
          setNamaInput(""); setPesanInput("");
        }}
        className="mt-3 px-4 py-2 rounded-xl bg-rose-600 text-white text-sm font-medium hover:opacity-90"
      >
        Send
      </button>

      {guest.length > 0 && (
        <div className="mt-4 grid gap-3">
          {guest.map((g, i) => (
            <Card key={i} className="p-4">
              <div className="text-sm font-semibold">{g.name}</div>
              <div className="text-xs text-neutral-500">{new Date(g.ts).toLocaleString()}</div>
              <p className="text-sm mt-1">{g.message}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function Why() {
  const days = useDaysTogether(TANGGAL_MULAI);
  return (
    <div className="sm:col-span-1">
      <div className="text-sm font-medium mb-2">Why this page exists?</div>
      <p className="text-sm text-neutral-600 leading-relaxed">
        Because love deserves a small place to rest. When we miss each other,
        we can open this page, look at the photos, read the notes, and remember:
        we keep choosing each other — day after day.
      </p>
      <div className="text-xs text-neutral-500 mt-2">We’ve been together for about <b>{days}</b> days.</div>
    </div>
  );
}
