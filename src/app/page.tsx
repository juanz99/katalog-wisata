"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import {
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Mountain,
  Ticket,
  Trees,
  Waves,
  X,
} from "lucide-react";

const categories = ["Semua", "Pegunungan", "Bahari", "Konservasi"] as const;

const destinations = [
  {
    title: "Kawah Putih Ciwidey",
    category: "Pegunungan",
    location: "Bandung Selatan, Jawa Barat",
    openHours: "07.00 - 17.00 WIB",
    price: "Rp30.000 - Rp81.000",
    desc: "Danau kawah vulkanik dengan air berwarna putih kehijauan yang dikelilingi hutan pegunungan sejuk.",
    fullDesc:
      "Kawah Putih merupakan danau kawah vulkanik Gunung Patuha yang terkenal dengan warna airnya yang dapat berubah-ubah sesuai kadar belerang dan cuaca, dikelilingi hutan mati dan udara sejuk pegunungan.",
    tags: ["Jawa Barat", "Pegunungan", "Alam"],
    icon: Mountain,
  },
  {
    title: "Kepulauan Raja Ampat",
    category: "Bahari",
    location: "Papua Barat Daya",
    openHours: "24 Jam (Akses Wisata)",
    price: "Rp500.000 (PIN Konservasi)",
    desc: "Surga bahari dengan gugusan pulau karst, air jernih, dan keanekaragaman terumbu karang terbaik.",
    fullDesc:
      "Kepulauan Raja Ampat memiliki lebih dari 1.500 pulau kecil dengan panorama karst ikonik di Wayag dan Piaynemo serta menjadi pusat keanekaragaman hayati laut tropis dunia.",
    tags: ["Papua Barat Daya", "Bahari", "Snorkeling"],
    icon: Waves,
  },
  {
    title: "Taman Nasional Komodo",
    category: "Konservasi",
    location: "Manggarai Barat, NTT",
    openHours: "06.00 - 17.00 WITA",
    price: "Rp150.000 - Rp250.000",
    desc: "Kawasan konservasi kelas dunia dengan padang sabana eksotis, pantai pasir merah muda, dan habitat komodo.",
    fullDesc:
      "Taman Nasional Komodo mencakup Pulau Komodo, Rinca, dan Padar. Pengunjung dapat melihat langsung komodo di habitat aslinya, mendaki Bukit Padar, serta bersantai di Pink Beach.",
    tags: ["NTT", "Konservasi", "Petualangan"],
    icon: Trees,
  },
];

type Destination = (typeof destinations)[number];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);

  const filteredDestinations =
    selectedCategory === "Semua"
      ? destinations
      : destinations.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-sky-500/30">
      {/* Efek Spotlight ala Aceternity UI */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="#38bdf8"
      />

      {/* Navbar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Compass className="w-5 h-5 text-sky-400" />
            <span>
              KatalogWisata<span className="text-sky-400">.id</span>
            </span>
          </div>
          <a href="#destinasi">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
            >
              <MapPin className="w-4 h-4 mr-2" />
              Jelajah Destinasi
            </Button>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-20">
        <section className="text-center max-w-2xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            Katalog Wisata Nusantara Modern &amp; Interaktif
          </h1>
          <p className="text-slate-400 text-base md:text-lg leading-relaxed">
            Temukan destinasi wisata alam, bahari, dan konservasi terbaik di
            Indonesia dalam balutan antarmuka modern berbasis Next.js 16,
            shadcn/ui, dan animasi Motion.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href="#destinasi">
              <Button className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold">
                Lihat Destinasi
              </Button>
            </a>
            <Button
              variant="outline"
              onClick={() => setSelectedDestination(destinations[0])}
              className="border-slate-700 bg-slate-900/50 text-slate-200 hover:bg-slate-800"
            >
              Rekomendasi Populer
            </Button>
          </div>
        </section>

        {/* Grid Destinasi Unggulan */}
        <section id="destinasi" className="space-y-6 scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-100">
                Destinasi Unggulan
              </h2>
              <span className="text-xs text-slate-400">
                Pilih kategori atau klik detail untuk melihat informasi lengkap
              </span>
            </div>

            {/* Filter Kategori */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  size="sm"
                  variant={selectedCategory === cat ? "default" : "outline"}
                  onClick={() => setSelectedCategory(cat)}
                  className={
                    selectedCategory === cat
                      ? "bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                      : "border-slate-700 bg-slate-900/60 text-slate-300 hover:bg-slate-800"
                  }
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredDestinations.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="bg-slate-900/70 border-slate-800 text-slate-100 h-full flex flex-col justify-between hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-5 h-5 text-sky-400" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-slate-400 text-sm">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="border-slate-700 text-slate-300 text-xs"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedDestination(item)}
                        className="w-full justify-between text-sky-400 hover:text-sky-300 hover:bg-slate-800/60"
                      >
                        Detail Destinasi
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>
      </main>

      {/* Modal Detail Destinasi */}
      <AnimatePresence>
        {selectedDestination && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDestination(null)}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <Badge className="bg-sky-500/15 text-sky-400 border-sky-500/30">
                    {selectedDestination.category}
                  </Badge>
                  <h3 className="text-xl font-bold text-slate-50 pt-1">
                    {selectedDestination.title}
                  </h3>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedDestination(null)}
                  className="text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedDestination.fullDesc}
              </p>

              <div className="space-y-2.5 rounded-lg bg-slate-950/60 border border-slate-800 p-4 text-sm">
                <div className="flex items-center gap-2.5 text-slate-300">
                  <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{selectedDestination.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-300">
                  <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{selectedDestination.openHours}</span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-300">
                  <Ticket className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{selectedDestination.price}</span>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={() => setSelectedDestination(null)}
                  className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold"
                >
                  Tutup
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}