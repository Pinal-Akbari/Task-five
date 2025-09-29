export default function LoadingPage({ text = "Loading.." }) {
  return (
    <div style={styles.wrap}>
      <p style={styles.text}>{text}</p>
    </div>
  );
}

const styles = {
  wrap: {
    position: "fixed",
    inset: 0,
    background: "#fff", // WHITE theme background
    display: "grid",
    placeItems: "center",
    zIndex: 9999,
  },
  text: {
    color: "#111",
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
    fontSize: "16px",
    fontWeight: 600,
    letterSpacing: "0.2px",
    opacity: 0.95,
  },
};
