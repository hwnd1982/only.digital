import { FC } from "react";
import * as Styled from "./styles";
import { ButtonsProps } from "./types";

export const Button: FC<ButtonsProps> = ({
  size = "md",
  mode,
  $design,
  disabled = false,
  type = "button",
  children,
  ...rest 
}) => {
  return (
    <Styled.Button
      $design={$design}
      size={size}
      mode={mode}
      type={type}
      disabled={disabled}
      {...rest}
    >
      {children}
    </Styled.Button>
  );
};