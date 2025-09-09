import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Plane,
  Building2,
  Sparkles,
  ChevronRight,
  Calendar,
  Users,
  Star,
  Phone,
  Mail,
  MapPinned,
  Send,
  Filter,
  Globe,
  IndianRupee,
  Clock,
  CheckCircle2,
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

// --------------------------------------------------
// Design tokens (Nothing/Teenage Engineering inspired)
// --------------------------------------------------
const tokens = {
  brand: {
    accent: "#6EE7B7", // mint accent
    accent2: "#A78BFA", // soft violet
    ink: "#0A0A0A",
    paper: "#FFFFFF",
    fog: "#F5F7FA",
    grid: "#EAECEF",
    muted: "#7C7F87",
  },
};

const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    region: "International",
    rating: 4.8,
    price: 58000,
    duration: 6,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1974&auto=format&fit=crop",
    badge: "Beach + Culture",
  },
  {
    id: 2,
    name: "Leh–Ladakh, India",
    region: "Domestic",
    rating: 4.9,
    price: 36000,
    duration: 7,
    image:
      "https://images.unsplash.com/photo-1573718314294-c58c27812c9f?q=80&w=2070&auto=format&fit=crop",
    badge: "Himalayan Roadtrip",
  },
  {
    id: 3,
    name: "Maldives",
    region: "International",
    rating: 4.7,
    price: 92000,
    duration: 5,
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1974&auto=format&fit=crop",
    badge: "Water Villas",
  },
  {
    id: 4,
    name: "Goa, India",
    region: "Domestic",
    rating: 4.6,
    price: 18000,
    duration: 4,
    image:
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2071&auto=format&fit=crop",
    badge: "Sun & Sand",
  },
  {
    id: 5,
    name: "Dubai, UAE",
    region: "International",
    rating: 4.5,
    price: 54000,
    duration: 5,
    image:
      "https://images.unsplash.com/photo-1546412414-e1885259561c?q=80&w=1974&auto=format&fit=crop",
    badge: "City Luxe",
  },
  {
    id: 6,
    name: "Kerala Backwaters",
    region: "Domestic",
    rating: 4.7,
    price: 22000,
    duration: 3,
    image:
      "https://images.unsplash.com/photo-1625315724562-08f5968a8667?q=80&w=1974&auto=format&fit=crop",
    badge: "Houseboat Escape",
  },
];

const services = [
  {
    icon: <MapPin className="h-5 w-5" />,
    label: "Domestic Travel",
    copy: "Curated India circuits: hills, heritage, beaches, and beyond.",
  },
  {
    icon: <Plane className="h-5 w-5" />,
    label: "International Travel",
    copy: "Visa-ready itineraries to 40+ countries, end‑to‑end support.",
  },
  {
    icon: <Building2 className="h-5 w-5" />,
    label: "Corporate Travel",
    copy: "Policy‑aligned bookings, negotiated rates, 24×7 concierge.",
  },
  {
    icon: <Sparkles className="h-5 w-5" />,
    label: "Customized Packages",
    copy: "Your dates, your pace, your vibe—fully personalized trips.",
  },
];

export default function TrippomapSite() {
  // Search & filters
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [budget, setBudget] = useState("All");
  const [duration, setDuration] = useState("All");

  const filtered = useMemo(() => {
    return destinations.filter((d) => {
      const matchesQuery = d.name.toLowerCase().includes(query.toLowerCase());
      const matchesRegion = region === "All" || d.region === region;
      const matchesBudget =
        budget === "All" ||
        (budget === "<25k" && d.price < 25000) ||
        (budget === "25k–50k" && d.price >= 25000 && d.price <= 50000) ||
        (budget === "50k+" && d.price > 50000);
      const matchesDuration =
        duration === "All" ||
        (duration === "Weekend (≤3)" && d.duration <= 3) ||
        (duration === "4–6 days" && d.duration >= 4 && d.duration <= 6) ||
        (duration === "7+ days" && d.duration >= 7);
      return matchesQuery && matchesRegion && matchesBudget && matchesDuration;
    });
  }, [query, region, budget, duration]);

  return (
    <div className="min-h-screen text-neutral-900 bg-white">
      {/* Subtle background grid inspired by Nothing */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 [background:radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.05)_1px,transparent_1px)] [background-size:20px_20px]"
      />

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur border-b border-neutral-200/60 bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-700 grid place-items-center text-white shadow-sm">
              <Globe className="h-4 w-4" />
            </div>
            <div className="font-extrabold tracking-tight text-xl">
              Trippomap
            </div>
            <span className="hidden sm:inline text-xs text-neutral-500 border-l pl-3 ml-3">
              Domestic & Global Travel Experts
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-700">
            <a href="#services" className="hover:text-black transition">
              Services
            </a>
            <a href="#popular" className="hover:text-black transition">
              Destinations
            </a>
            <a href="#packages" className="hover:text-black transition">
              Packages
            </a>
            <a href="#contact" className="hover:text-black transition">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" className="rounded-2xl">
                  Inquiry
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg rounded-2xl">
                <DialogHeader>
                  <DialogTitle>Plan your next trip</DialogTitle>
                </DialogHeader>
                <InquiryForm />
              </DialogContent>
            </Dialog>
            <a
              href="https://wa.me/918123356580"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm hover:shadow-sm transition"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-neutral-50 via-white to-white" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl md:text-5xl font-extrabold tracking-tight"
              >
                Travel, slim and smart—
                <span className="block text-neutral-500">
                  designed around you.
                </span>
              </motion.h1>
              <p className="mt-4 text-neutral-600 max-w-xl">
                Minimal planning, maximal experience. Explore domestic gems and
                global icons—with a user experience engineered for clarity and
                speed.
              </p>

              {/* Search bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="mt-6 rounded-2xl border bg-white/70 backdrop-blur p-3 shadow-sm"
              >
                <div className="grid sm:grid-cols-4 gap-2">
                  <div className="col-span-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                      <Input
                        placeholder="Where to? (e.g., Bali, Ladakh)"
                        className="pl-9 rounded-xl"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-neutral-400" />
                    <Input
                      type="text"
                      placeholder="Dates (flexible)"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-neutral-400" />
                    <Input
                      type="number"
                      placeholder="Travellers"
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <CheckCircle2 className="h-4 w-4" /> Instant expert help
                  </div>
                  <a href="#packages">
                    <Button className="rounded-xl">Search Trips</Button>
                  </a>
                </div>
              </motion.div>

              <div className="mt-6 flex items-center gap-6 text-sm text-neutral-500">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4" /> 4.8/5 traveller happiness
                </div>
                <div className="flex items-center gap-2">
                  <MapPinned className="h-4 w-4" /> Calicut & Bangalore offices
                </div>
              </div>
            </div>

            {/* Visual block */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative h-[340px] md:h-[420px] rounded-3xl overflow-hidden border"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-neutral-50" />
              <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
              {/* Abstract cards */}
              <div className="absolute inset-6 grid grid-cols-2 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                    className="rounded-2xl border bg-white/80 backdrop-blur p-4 shadow-sm"
                  >
                    <div className="text-xs text-neutral-500">Featured</div>
                    <div className="mt-2 font-semibold">
                      Crafted itineraries
                    </div>
                    <div className="mt-4 h-16 rounded-xl bg-gradient-to-br from-neutral-200 to-neutral-100" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold">Services</h2>
            <a
              href="#contact"
              className="text-sm text-neutral-600 hover:text-black"
            >
              Talk to an expert →
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <Card
                key={s.label}
                className="rounded-2xl border-neutral-200/70 hover:shadow-md transition"
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span className="grid h-8 w-8 place-items-center rounded-xl border bg-white/60">
                      {s.icon}
                    </span>
                    {s.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">{s.copy}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section id="popular" className="py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-2xl md:text-3xl font-bold">Popular now</h2>
            <div className="text-sm text-neutral-600">
              Curated by Trippomap experts
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.slice(0, 6).map((d) => (
              <motion.a
                href="#packages"
                key={d.id}
                whileHover={{ y: -2 }}
                className="group rounded-3xl overflow-hidden border bg-white hover:shadow-lg transition block"
              >
                <div className="h-44 w-full overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-neutral-500">{d.badge}</div>
                  <div className="mt-1 font-semibold tracking-tight">
                    {d.name}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-neutral-600">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-4 w-4" /> {d.rating}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <IndianRupee className="h-4 w-4" />{" "}
                      {d.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGE BROWSING + FILTERS */}
      <section id="packages" className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-bold">Browse packages</h2>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Filter className="h-4 w-4" /> Smart filters
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                {["All", "Domestic", "International"].map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={budget} onValueChange={setBudget}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Budget" />
              </SelectTrigger>
              <SelectContent>
                {["All", "<25k", "25k–50k", "50k+"].map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Duration" />
              </SelectTrigger>
              <SelectContent>
                {["All", "Weekend (≤3)", "4–6 days", "7+ days"].map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destination…"
              className="rounded-xl"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((d) => (
              <Card
                key={d.id}
                className="rounded-2xl overflow-hidden border hover:shadow-md transition"
              >
                <div className="h-40 w-full overflow-hidden">
                  <img
                    src={d.image}
                    alt={d.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs text-neutral-500">{d.badge}</div>
                      <div className="font-semibold">{d.name}</div>
                    </div>
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4" /> {d.rating}
                      </div>
                      <div className="text-xs text-neutral-500 inline-flex items-center gap-1">
                        <Clock className="h-4 w-4" /> {d.duration} days
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm font-semibold inline-flex items-center gap-1">
                      <IndianRupee className="h-4 w-4" />{" "}
                      {d.price.toLocaleString("en-IN")}
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="rounded-xl">Enquire</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg rounded-2xl">
                        <DialogHeader>
                          <DialogTitle>Enquiry — {d.name}</DialogTitle>
                        </DialogHeader>
                        <InquiryForm
                          defaultMessage={`Hi Trippomap team, I'm interested in the ${
                            d.name
                          } package (approx. ₹${d.price.toLocaleString(
                            "en-IN"
                          )}, ${d.duration} days). Please share details.`}
                        />
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-neutral-500">
              No packages match your filters. Try adjusting criteria.
            </div>
          )}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border bg-gradient-to-br from-neutral-50 to-white p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm text-neutral-500">Ready when you are</div>
              <h3 className="text-xl md:text-2xl font-bold">
                Get a custom itinerary in under 24 hours
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <a href="tel:+918123356580">
                <Button
                  variant="secondary"
                  className="rounded-xl inline-flex gap-2"
                >
                  <Phone className="h-4 w-4" /> Call
                </Button>
              </a>
              <a href="mailto:trippomapholidays@gmail.com">
                <Button
                  variant="outline"
                  className="rounded-xl inline-flex gap-2"
                >
                  <Mail className="h-4 w-4" /> Email
                </Button>
              </a>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="rounded-xl inline-flex gap-2">
                    <Send className="h-4 w-4" /> Quick Enquiry
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg rounded-2xl">
                  <DialogHeader>
                    <DialogTitle>Quick Enquiry</DialogTitle>
                  </DialogHeader>
                  <InquiryForm />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="pt-12 pb-10 border-t bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-2xl bg-black grid place-items-center text-white">
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-extrabold text-lg">
                    Trippomap Holidays Pvt Ltd
                  </div>
                  <div className="text-xs text-neutral-500">
                    Domestic and Global Travel Experts
                  </div>
                </div>
              </div>
              <div className="mt-4 text-sm text-neutral-600 max-w-lg">
                Calicut | Bangalore
                <br />
                Office: Bypass Junction, 5/1110, Paithoth Rd, Menhaniam,
                Perambra, Kerala 673525
              </div>
              <div className="mt-4 flex flex-col sm:flex-row gap-3 text-sm">
                <a
                  href="tel:+918123356580"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <Phone className="h-4 w-4" /> 81233 56580
                </a>
                <a
                  href="tel:+918089804030"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <Phone className="h-4 w-4" /> 80898 04030
                </a>
                <a
                  href="mailto:trippomapholidays@gmail.com"
                  className="inline-flex items-center gap-2 hover:underline"
                >
                  <Mail className="h-4 w-4" /> trippomapholidays@gmail.com
                </a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-neutral-500">
                <a href="#" aria-label="Instagram" className="hover:text-black">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Facebook" className="hover:text-black">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" aria-label="LinkedIn" className="hover:text-black">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Twitter" className="hover:text-black">
                  <Twitter className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <div className="font-semibold mb-3">Quick Links</div>
              <ul className="space-y-2 text-sm text-neutral-600">
                <li>
                  <a href="#popular" className="hover:underline">
                    Popular Destinations
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:underline">
                    Packages
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:underline">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-semibold mb-3">Newsletter</div>
              <div className="text-sm text-neutral-600">
                Get fresh deals and travel tips.
              </div>
              <div className="mt-3 flex gap-2">
                <Input placeholder="you@example.com" className="rounded-xl" />
                <Button className="rounded-xl">Join</Button>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t text-xs text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              © {new Date().getFullYear()} Trippomap Holidays Pvt Ltd. All
              rights reserved.
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:underline">
                Privacy
              </a>
              <a href="#" className="hover:underline">
                Terms
              </a>
              <a href="#" className="hover:underline">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/918123356580"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 md:right-8 md:bottom-8 h-12 w-12 rounded-full grid place-items-center shadow-lg border bg-white hover:scale-105 transition"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}

function InquiryForm({
  defaultMessage = "Hi Trippomap team, I’d like help planning a trip. Please contact me.",
}) {
  return (
    <form className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input placeholder="Full name" className="rounded-xl" required />
        <Input
          type="tel"
          placeholder="Phone number"
          className="rounded-xl"
          required
        />
      </div>
      <Input type="email" placeholder="Email" className="rounded-xl" />
      <Textarea
        placeholder="Tell us about your trip…"
        className="rounded-xl min-h-[96px]"
        defaultValue={defaultMessage}
      />
      <div className="flex items-center justify-between">
        <div className="text-xs text-neutral-500">
          We’ll get back within 24 hours.
        </div>
        <Button type="submit" className="rounded-xl">
          Submit
        </Button>
      </div>
    </form>
  );
}
