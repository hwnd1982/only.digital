import { SwiperSlide, Swiper } from "swiper/react"
import styled from "styled-components";
import { Button } from "@/shared/ui/button";
import { MOBILE } from "@/shared/styles/breakpoints";

export const SliderWrapper = styled.div`
  position: relative;
  width: 100%;
  overflow-anchor: none;
  z-index: 1;

  @media (min-width: ${MOBILE + .1}px) {
    &::before, &::after {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      width: 6rem;
      z-index: 2;
    }

    &::before {
      left: -6rem;
      background-image: ${({ theme }) => theme.colors.leftGradient};
    }

    &::after {
      right: -6rem;
      background-image: ${({ theme }) => theme.colors.rightGradient};
    }
  }
`;

export const Year = styled.h2`
  font-size: 3.2rem;
  color: ${({ theme }) => theme.colors.blue };
  font-family: ${({ theme }) => theme.fonts.bebasNeue };
  text-transform: uppercase;
  margin: 0 0 3.2rem;

  @media (min-width: ${MOBILE + .1}px) {
    font-size: 2.4rem;
    margin-bottom: 1.6rem;
  }
`;

export const Info = styled.p`
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  line-clamp: 4;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
`;

export const Slider = styled(Swiper)`
  overflow: visible;
  margin-right: -4.8rem;
  padding: 4rem 0;

  @media (min-width: ${MOBILE + .1}px) {
    padding-top: 0;
    margin-right: -8rem;
  }
`;

export const Slide = styled(SwiperSlide)`
  padding-right: 4.8rem;

  @media (min-width: ${MOBILE + .1}px) {
    padding-right: 8rem;
  }

  @media (max-width: ${MOBILE}px) {
    transition: opacity .4s ease-in-out;
    &:not(.swiper-slide-active) {
      opacity: 0.4;
    }
  }
`;

export const NavButton = styled(Button)`
  position: absolute;
  top: 4rem;
  z-index: 3;
  
  &.prev {
    left: -2rem;
    transform: translate(-100%, 0);

    &:disabled {
    transform: translate(-75%, 0);
  }
  }

  &.next {
    right: -2rem;
    transform: translate(100%, 0);

    &:disabled {
      transform: translate(75%, 0);
    }
  }
`;

export const Topic = styled.h2`
  @media (max-width: ${MOBILE}px) {
    font-size: 3.2rem;
    border-bottom: 2px solid #C7CDD9;
    padding-bottom: 5.6rem;
  }
`;