import type { Metadata } from "next";
import CollectionPage, { type CollectionItem } from "@/components/CollectionPage";

export const metadata: Metadata = {
  title: "Projects | RRAP",
  description:
    "A selection of software projects and digital products developed by Rizky Ryu Aditya Putra.",
};

const projects: CollectionItem[] = [
  {
    title: "KyoutaWallet",
    description:
      "Personal finance dashboard to monitor Livin' Mandiri, GoPay, DANA, and cash balances with webhook auto-tracking and manual transaction logging.",
    label: "Personal finance web app",
    mark: "WALLET",
    accent: "#60a5fa",
    details: ["Web App", "Webhook Auto-Tracking", "E-Wallet & Bank", "Vercel"],
    href: "https://kyouta-wallet.vercel.app/",
    image: "/images/Projects/kyouta-wallet.png",
  },
  {
    title: "KyoutaStore",
    description:
      "Instant 24/7 game top-up and voucher storefront with real-time order tracking, search, and category filtering across 15+ mobile and PC games.",
    label: "Game top-up storefront",
    mark: "STORE",
    accent: "#f97316",
    details: ["Web App", "Top-Up Store", "Order Tracking", "Vercel"],
    href: "https://kyouta-store.vercel.app/",
    image: "/images/Projects/kyouta-store.png",
  },
  {
    title: "BSMR Website",
    description:
      "A remake of the BSMR website, developed at Quantum Teknologi Nusantara.",
    label: "Website remake",
    mark: "BSMR",
    accent: "#a7c7ff",
    details: ["Next.js", "Python", "SQLAlchemy", "MySQL", "AWS S3"],
  },
  {
    title: "Meepo Tools",
    description:
      "Tools created for Meepo as part of Quantum Teknologi Nusantara's product work.",
    label: "Product tools",
    mark: "MEEPO",
    accent: "#c2a5ff",
    details: ["Next.js", "Fastify", "Sequelize", "MySQL", "AWS S3"],
  },
  {
    title: "Avian Website",
    description:
      "A remake of the Avian website, built using Next.js and Vue.js.",
    label: "Website remake",
    mark: "AVIAN",
    accent: "#f3c779",
    details: ["Next.js", "Vue.js"],
  },
];

export default function ProjectsPage() {
  return (
    <CollectionPage
      title="Projects"
      eyebrow="Selected work · RRAP"
      intro="A selection of deployed web applications, personal projects, and products I worked on at Quantum Teknologi Nusantara."
      items={projects}
    />
  );
}
