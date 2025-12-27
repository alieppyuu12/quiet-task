export function HomeRecent() {
  return (
    <div className="home-recent">
      <div className="home-title">Recent</div>

      <div className="home-grid">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="home-card" />
        ))}
      </div>
    </div>
  )
}
