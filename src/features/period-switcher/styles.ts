import styled from "styled-components";
import { DEFAULT_RADIUS } from "./config";
import { MOBILE } from "@/shared/styles/breakpoints";

export const Navigation = styled.div`
  display: flex;
  align-items: center;
  gap: 1.6rem;

  @media (min-width: ${MOBILE + .1}px) {
    gap: 2rem;
  }
`;

export const RadialBullets = styled.div`
  position: relative;
  width: ${DEFAULT_RADIUS * 2 / 10}rem;
  height: ${DEFAULT_RADIUS * 2 / 10}rem;
  margin: 0 auto;
  user-select: none;
  z-index: 1;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.colors.blackBlue200};
    z-index: -1;
  }
`;

export const LinearBullets = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
`;

export const FractionItem = styled.span`
  &:first-child {
    order: -1;
  }

  &:last-child {
    order: 1;
  }
`;

export const Fraction = styled.div`
  display: flex;
  align-items: center;
  font-size: 2.8rem;
  line-height: 1;
  margin-bottom: 2rem;

  @media (min-width: ${MOBILE + .1}px) {
    font-size: 1.4rem;
  }

  &::after {
    content: "/";
  }
`;

export const Dot = styled.div<{ $isActive?: boolean }>`
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 50%;
  opacity: ${({ $isActive }) => $isActive ? 1 : .4};
  background-color: ${({ theme }) => theme.colors.blackBlue};
  transition: .5s ease-in-out;

  @media (min-width: ${MOBILE + .1}px) {
    width: ${({ $isActive }) => $isActive ? 5.6 : 0.6}rem;
    height: ${({ $isActive }) => $isActive ? 5.6 : 0.6}rem;
    box-shadow: 0 0 0 1px ${
      ({ $isActive, theme }) => (
        $isActive ? theme.colors.blackBlue200 : theme.colors.blackBlue
      )} inset;
    background-color: ${({ $isActive, theme }) => ($isActive ? theme.colors.bg : theme.colors.blackBlue)};
    opacity: 1;
    pointer-events: none;
  }
`;

export const Index = styled.div<{ $isActive?: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  opacity: ${ ({$isActive}) => $isActive ? 1 : 0 };
  transition: .4s ease-in-out;
  font-size: 2rem;
  line-height: 1.5;
  pointer-events: none;
  user-select: none;
`;

export const Topic = styled.h2<{ $isReady: boolean }>`
  position: absolute;
  top: 50%;
  right: -2rem;
  font-size: 2rem;
  line-height: 1.5;
  transform: translate(${({ $isReady }) => $isReady ? "100%": "calc(100% + 2rem)" }, -50%);
  opacity: ${({ $isReady }) => $isReady ? 1 : 0};
  transition: .4s ease-in-out;
  white-space: nowrap;
`

export const Bullet = styled.div<{ $isActive: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 5.6rem;
  height: 5.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: 0 0;
  cursor: pointer;
  outline: none;

  &:hover > ${Dot}{
    background-color: ${({ theme }) => theme.colors.bg};
    width: 5.6rem;
    height: 5.6rem;
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.blackBlue200} inset;
  }

  &:hover > ${Index}{
    opacity: 1;
  }
`;
