import { lazy, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import { faker } from "@faker-js/faker";
import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import SectionTitle from "../components/SectionTitle";
import ShopGrid from "../components/ShopGrid";

const Footer = lazy(() => import("../components/Footer"));
const PaymentModal = lazy(() => import("../components/PaymentModal"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Design Pack",
  price: () => parseFloat(faker.commerce?.price?.({ min: 5, max: 25 }) || "12.50"),
  sentence: () => faker.lorem?.sentence?.() || "Ready-made design for instant download.",
};

const generateProducts = (count = 9) => {
  const items = ["Minimal Poster", "Social Pack", "Brand Kit", "Poster Set", "IG Templates", "Logo Pack", "Flyer Bundle", "Card Set", "Icon Pack"];
  return Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    name: items[i] || fake.productName(),
    description: fake.sentence(),
    price: fake.price(),
    image: `https://images.pexels.com/photos/5908707/pexels-photo-5908707.jpeg-design}`,
  }));
};

export default function Shop() {
  const nav = useNavigate();
  const [products] = useState(() => generateProducts(9));
  const [payOpen, setPayOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleBuy = (p) => {
    setSelected(p);
    setPayOpen(true);
  };

  const navLinks = [
    { route: "/", label: "Home" },
    { route: "/portfolio", label: "Portfolio" },
    { route: "/shop", label: "Shop" },
    { route: "/about", label: "About Me" },
  ];

  const footerLinks = [
    { route: "/", label: "Home" },
    { route: "/portfolio", label: "Portfolio" },
    { route: "/shop", label: "Shop" },
    { route: "/about", label: "About Me" },
    { route: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF5] font-['Nunito']">
      <Header navLinks={navLinks} brandName="Rawda's Pixels" />
      <main className="pt-24">
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
            <SectionTitle text="Shop" />
            <p className="text-lg text-slate-700 mt-4 max-w-2xl mx-auto">Ready-made designs for instant download. Secure payment and immediate delivery.</p>
          </motion.div>
          <ShopGrid products={products} onBuy={handleBuy} />
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.6 }} className="text-center mt-16">
            <p className="text-sm text-slate-600">Payments are secure and encrypted. You’ll receive your files instantly after purchase.</p>
          </motion.div>
        </section>
      </main>
      <Suspense fallback={<div className="h-40" />}>
        <Footer footerLinks={footerLinks} />
        <PaymentModal open={payOpen} product={selected} onClose={() => setPayOpen(false)} />
      </Suspense>
    </div>
  );
}