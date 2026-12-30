// Shared section layout: a label in the left rail, content in the right column.
export default function Section({ id, label, note, children }) {
  return (
    <section id={id} className="page-container">
      <div className="rail-grid border-t border-line py-14 md:py-20">
        <div className="mb-8 md:mb-0">
          <h2 className="text-2xl font-semibold leading-tight tracking-tight">{label}</h2>
          {note && <p className="mt-3 max-w-[34ch] text-sm leading-6 text-muted">{note}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
