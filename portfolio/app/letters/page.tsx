import type { Metadata } from "next";
import LettersPage from "@/components/letters/LettersPage";

export const metadata: Metadata = {
  title: "Letters · Arham Kachhara",
  description: "Write emotional letters, add stickers, send anonymously or publicly.",
};

export default function Page() {
  return <LettersPage />;
}
