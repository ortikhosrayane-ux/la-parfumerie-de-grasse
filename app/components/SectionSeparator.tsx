/**
 * Section separator — animé via ScrollRevealInit (CSS class ".section-sep").
 * Pure server component — no JS observer needed here.
 */
export default function SectionSeparator() {
  return (
    <div className="section-sep my-0 px-6 max-w-7xl mx-auto w-full" aria-hidden="true">
      <div className="section-sep-line" />
      <div className="section-sep-spark" />
    </div>
  );
}
