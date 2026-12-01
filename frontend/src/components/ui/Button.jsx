export default function Button({ variant = "primary", className = "", children, ...props }) {
  return <button className={`${variant === "secondary" ? "secondary-button" : "primary-button"} ${className}`} {...props}>{children}</button>;
}
