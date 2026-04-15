import type { Metadata } from "next";
import QuizContent from "./QuizContent";

export const metadata: Metadata = {
  title: "Guide olfactif — Trouvez votre parfum idéal",
  description: "Répondez à 4 questions et découvrez les parfums VPS DIRECT qui correspondent à votre personnalité et vos préférences olfactives.",
};

export default function GuidePage() {
  return <QuizContent />;
}
