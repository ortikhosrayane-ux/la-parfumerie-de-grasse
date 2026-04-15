import type { Metadata } from "next";
import QuizContent from "./QuizContent";

export const metadata: Metadata = {
  title: "Trouvez votre Parfum Idéal — Quiz Olfactif | VPS DIRECT",
  description: "Répondez à 4 questions et découvrez les parfums qui correspondent à votre personnalité. Guide interactif par VPS DIRECT.",
  alternates: { canonical: "https://vpsdirect.fr/guide" },
  openGraph: { title: "Quiz Olfactif | VPS DIRECT", description: "4 questions pour trouver votre parfum idéal.", url: "https://vpsdirect.fr/guide" },
};

export default function GuidePage() {
  return <QuizContent />;
}
