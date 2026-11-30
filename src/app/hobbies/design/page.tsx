import type { Metadata } from "next";
import HobbyGalleryPage from "@/components/hobbies/HobbyGalleryPage";
import { hobbyWorks } from "@/data/hobbies/works";

export const metadata: Metadata = {
  title: "Design | Hobbies | RRAP",
  description: "Visual and interface design work by Rizky Ryu Aditya Putra.",
};

export default function DesignPage() {
  return (
    <HobbyGalleryPage
      title="Design"
      intro="A gallery of my web and visual design work."
      works={hobbyWorks.design}
    />
  );
}
