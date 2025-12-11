export default function LoadingListings() {
  return (
    <div>
      <h1 className="pageTitle">Browse listings</h1>
      <p className="muted">Loading…</p>
      <div className="grid">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card" style={{ height: 260, opacity: 0.7 }} />
        ))}
      </div>
    </div>
  );
}
