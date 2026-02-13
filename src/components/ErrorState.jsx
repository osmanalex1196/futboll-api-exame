export default function ErrorState({ message }) {
  if (!message) return null;
  return (
    <div style={{ padding: 12, border: "1px solid #ddd", borderRadius: 12 }}>
      <b>Error:</b> {message}
    </div>
  );
}
