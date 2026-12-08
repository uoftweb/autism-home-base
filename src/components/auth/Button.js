import styles from "./Button.module.css";

export default function Button({
  variant = "primary",
  type = "button",
  fullWidth = false,
  className,
  children,
  ...rest
}) {
  const classes = [
    styles.button,
    styles[`button-${variant}`],
    fullWidth && styles["button-full-width"],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
