import type { Metadata } from "next";
import ComparerContent from "./ComparerContent";

export const metadata: Metadata = {
  title: "Comparateur de parfums",
  description: "Comparez jusqu'à 3 parfums VPS DIRECT côte à côte : notes olfactives, famille, contenance et prix.",
};

export default function ComparerPage() {
  return <ComparerContent />;
}
