const items = [
  "🏠 Home",
  "👤 Characters",
  "🏢 Companies",
  "🚁 Aircraft",
  "🚗 Vehicles",
  "📅 Timeline",
  "🖼 Gallery",
  "📍 Locations",
];

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "240px",
        background: "#1f2937",
        padding: "20px",
        borderRight: "1px solid #374151",
      }}
    >
      {items.map((item) => (
        <div
          key={item}
          style={{
            padding: "12px",
            marginBottom: "8px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {item}
        </div>
      ))}
    </aside>
  );
}