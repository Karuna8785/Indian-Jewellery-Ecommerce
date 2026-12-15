export default function LoadingState({ message = "Curating Royal Collections..." }) {
  return (
    <div style={{ textAlign: "center", padding: "64px 20px", color: "var(--burgundy)" }}>
      <div className="spinner-gold" />
      <p style={{ marginTop: 14, fontFamily: "var(--font-serif)", fontSize: "1.15rem" }}>{message}</p>
    </div>
  );
}
