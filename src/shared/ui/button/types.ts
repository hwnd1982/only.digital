export type ButtonsProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "size"> & {
  size?: "md" | "sm";
  mode?: "icon";
  $design: "outlined" | "filled";
};