export default function HeartButton({ on, onClick, ariaLabel, title }) {
  return (
    <button
      type="button"
      className={`ns-heartBtn ${on ? "on" : ""}`}
      onClick={onClick}
      aria-label={ariaLabel}
      title={title}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={on ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.8 4.6c-1.7-1.6-4.3-1.5-5.9.2L12 7.7 9.1 4.8C7.5 3.1 4.9 3 3.2 4.6c-1.8 1.7-1.9 4.6-.2 6.4l8.2 8.3c.4.4 1 .4 1.4 0l8.2-8.3c1.7-1.8 1.6-4.7-.2-6.4z" />
      </svg>
    </button>
  );
}
