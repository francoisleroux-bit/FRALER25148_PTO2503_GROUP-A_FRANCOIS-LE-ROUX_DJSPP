/**
 * Error message.
 * @param {{ message: string }} props
 * @returns {JSX.Element}
 */
export default function ErrorMessage({ message }) {
  return (
    <p style={{ marginTop: 18, color: "crimson", fontWeight: 700 }}>
      {message}
    </p>
  );
}
