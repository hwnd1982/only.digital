import { DEFAULT_RADIUS } from "@/features/period-switcher/config";
import { MOBILE } from "@/shared/styles/breakpoints";
import styled from "styled-components";

export const Wrapper = styled.div`
  padding: 0 4rem;
  min-height: 100dvh;

  @media (min-width: ${MOBILE + .1}px) {
    display: grid;
    grid-template-columns: 2fr 144rem 1fr;
  }

  @media (max-width: ${MOBILE}px) {
    display: flex;
    flex-direction: column;
    width: 100%;
    overflow: hidden;
    overflow-anchor: none;
  }
`;

export const Inner = styled.section`
  position: relative;
  padding: 12rem 0 6.4rem;

  @media (min-width: ${MOBILE + .1}px) {
    grid-column: 2;
    padding: 17rem 8rem 10.4rem;
    border-left: 1px solid ${({ theme }) => theme.colors.blackBlue100};
    border-right: 1px solid ${({ theme }) => theme.colors.blackBlue100};

    &::before, &::after {
      content: "";
      position: absolute;
    }
  
    &::before{
      top: 0;
      left: 50%;
      bottom: 0;
      transform: translateX(.5px);
      border-left: 1px solid ${({ theme }) => theme.colors.blackBlue100}
    }
  
    &::after {
      top: ${DEFAULT_RADIUS / 10 + 17}rem;
      left: 0;
      right: 0;
      transform: translateY(.5px);
      border-top: 1px solid ${({ theme }) => theme.colors.blackBlue100}
    }
  }

  @media (max-width: ${MOBILE}px) {
    display: flex;
    flex-direction: column;
    height: 100%;
    flex-grow: 1;
  }
`;

export const Title = styled.h1`
  font-size: 4rem;
  font-weight: 700;
  margin: 0 0 11.2rem;
  max-width: 26rem;

  @media (min-width: ${MOBILE + .1}px) {
    position: relative;
    grid-area: stack;
    align-self: start;    
    font-size: 5.6rem;
    max-width: 36rem;
    margin-bottom: 0;
  
    &::before {
      content: "";
      position: absolute;
      top: .8rem;
      left: -8rem;
      bottom: .8rem;
      width: 5px;
      background-image: ${({ theme }) => theme.colors.gradient};
    }
  }
`;

export const Years = styled.div`
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  user-select: none;
  z-index: 2;
  justify-self: center;
  width: 100%;

  @media (min-width: ${MOBILE + .1}px) {
    grid-area: stack;
    align-self: center;
    max-width: 97.4rem;
    mix-blend-mode: multiply;
  }
`;

export const Year = styled.div`
  font-weight: 700;
  font-size: 11.2rem;
  letter-spacing: -0.02em;

  &:first-child {
    color: ${({ theme }) => theme.colors.iris}
  }

  &:last-child {
    color: ${({ theme }) => theme.colors.fuschia}
  }

  @media (min-width: ${MOBILE + .1}px) {
    font-size: 20rem;
    line-height: .8;
  }
`;

export const PeriodSwitcherWrapper = styled.div`
  width: 100%;
  overflow-anchor: none;

  @media (max-width: ${MOBILE}px) {
    padding-bottom: 7.2rem;
    flex-grow: 1;
  }

  & > .period-switcher-controls {
    position: absolute;
    left: 0;
    bottom: 6.4rem;
    transform: translateY(5rem);
    z-index: 2;

    @media (min-width: ${MOBILE + .1}px) {
      bottom: 0;
      transform: translateY(50%);
    }
  }

  & > .period-switcher-linear-bullets {
    position: absolute;
    left: 50%;
    bottom: 6.4rem;
    transform: translateX(-50%);
    z-index: 3;
  }

  @media (min-width: ${MOBILE + .1}px) {
    position: relative;
    display: grid;
    grid-template: 1fr / 1fr;
    grid-template-areas: "stack";

    & > .period-switcher-radial-bullets {
      grid-area: stack;
    }
  }
`;

export const EventSliderWrapper = styled.div`
  position: relative;
  overflow: hidden;
  padding: 0 4rem 10rem;
  width: calc(100% + 8rem);
  /* min-height: 46.8rem; */
  margin: 0 -4rem;

  @media (min-width: ${MOBILE + .1}px) {
    min-height: auto;
    padding: 9.6rem 6rem 0;
    margin: 0 -6rem;
    width: calc(100% + 12rem);
  }
`;

