export default function Header() {
  return (
    <header
      style={{
        height: "70px",
        background: "#1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 30px",
        borderBottom: "1px solid #374151",
      }}
    >
      <h2>🔥 FireBird Archives</h2>

      <input
        placeholder="Search..."
        style={{
          width: "250px",
          padding: "10px",
          borderRadius: "8px",
          border: "none",
          background: "#374151",
          color: "white",
        }}
      />
    </header>
  );
}