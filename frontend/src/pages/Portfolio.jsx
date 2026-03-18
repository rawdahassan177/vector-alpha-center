import { useState,lazy,Suspense } from "react";
import { faker } from "@faker-js/faker";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import PortfolioGrid from "../components/PortfolioGrid";
import DesignModal from "../components/DesignModal";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Design Project",
  productDescription: () => faker.commerce?.productDescription?.() || "Creative pastel design for modern brands.",
  price: () => parseFloat(faker.commerce?.price?.({ min: 15, max: 95 }) || "29.99"),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockDesigns = (count = 12) => {
  const categories = ["Social Media Posts", "Posters"];
  const tools = ["Photoshop", "Canva", "Illustrator", "Figma"];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.productName(),
    category: categories[Math.floor(Math.random() * categories.length)],
    description: fake.productDescription(),
    tools: tools.slice(0, 2 + Math.floor(Math.random() * 2)),
    image: "https://images.pexels.com/photos/4108126/pexels-photo-4108126.jpeg",
    price: `$${fake.price().toFixed(2)}`,
    createdAt: fake.recentDate(),
  }));
};

function Portfolio() {
  const [designs] = useState(() => generateMockDesigns(12));
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", "Social Media Posts", "Posters"];
  const filtered = categoryFilter === "All" ? designs : designs.filter(d => d.category === categoryFilter);

  return (
    <div className="min-h-screen bg-[#FFFDF5] font-['Nunito']">
      <Header navLinks={[{ route: "/", label: "Home" }, { route: "/portfolio", label: "Portfolio" }, { route: "/shop", label: "Shop" }, { route: "/about", label: "About Me" }]} brandName="Rawda's Pixels" />
      
      <section className="pt-32 pb-12 px-4 md:px-6">
        <div className="container mx-auto text-center mb-12">
          <SectionTitle text="Portfolio" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-6 flex justify-center gap-3 flex-wrap">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategoryFilter(cat)} className={`px-4 py-2 rounded-[48px] font-semibold transition-all duration-300 ${categoryFilter === cat ? "bg-[#EA7FAF] text-white shadow-[8px_8px_0_0_#0F172A]" : "bg-white text-slate-700 shadow-md hover:scale-105 active:scale-95"}`}>
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
        <PortfolioGrid designs={filtered} onClick={setSelectedDesign} />
      </section>

      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer footerLinks={[{ route: "/", label: "Home" }, { route: "/portfolio", label: "Portfolio" }, { route: "/shop", label: "Shop" }, { route: "/about", label: "About Me" }]} />
      </Suspense>

      <DesignModal open={!!selectedDesign} design={selectedDesign} onClose={() => setSelectedDesign(null)} />
    </div>
  );
}

export default Portfolio;