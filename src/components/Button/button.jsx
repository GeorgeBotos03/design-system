import "./button.css";

export default function Button({ variant, children, onClick, disabled }) {
  return (
    <button
      className={`button ${
        variant === "secondary"
          ? "secondary"
          : variant === "outline"
          ? "outline"
          : "primary"
      } ${disabled ? "disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
