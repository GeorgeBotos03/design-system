import "./button.css";

export default function Button({
  variant = "primary",
  children,
  onClick,
  disabled,
}) {
  const isValid = 
    variant === "primary" || variant === "secondary" || variant === "outline";

  if (!isValid) {
    return <button className="button">{children}</button>;
  }

  return (
    <button
      className={`button ${variant} ${disabled ? "disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
