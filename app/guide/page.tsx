import type { Metadata } from "next";
import QuizContent from "./QuizContent";

export const metadata: Metadata = {
  title: "Trouvez votre Parfum Idéal — Quiz Olfactif | La Parfumerie de Grasse",
  description: "Répondez à 4 questions et découvrez les parfums qui correspondent à votre personnalité. Guide interactif par La Parfumerie de Grasse.",
  alternates: { canonical: "https://vpsdirect.fr/guide" },
  openGraph: { title: "Quiz Olfactif | La Parfumerie de Grasse", description: "4 questions pour trouver votre parfum idéal.", url: "https://vpsdirect.fr/guide" },
};

export default function GuidePage() {
  return <QuizContent />;
}
