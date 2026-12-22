import styled, { css } from 'styled-components';
import {Link, NavLink} from 'react-router-dom' ;
import {FaTimes} from 'react-icons/fa'
import {MdKeyboardArrowDown} from 'react-icons/md'

export const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 998;
  background: rgba(0, 0, 0, 0.45);
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.3s ease, visibility 0s linear ${({ $isOpen }) => ($isOpen ? '0s' : '0.3s')};

  @media screen and (min-width: 48.0625rem) { /* 769px */
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const SidebarContainer = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  z-index: 999;
  width: min(80vw, 20rem);
  height: 100vh;
  height: 100dvh; /* excludes the browser bars on phones */
  box-sizing: border-box;
  padding: 1rem 1.5rem;
  padding-top: calc(1rem + env(safe-area-inset-top));
  padding-right: calc(1.5rem + env(safe-area-inset-right));
  padding-bottom: calc(1rem + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  background: white;
  font-family: 'Open Sans', sans-serif;
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(100%)')};
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    visibility 0s linear ${({ $isOpen }) => ($isOpen ? '0s' : '0.3s')};

  @media screen and (min-width: 48.0625rem) { /* 769px */
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const CloseIcon = styled(FaTimes)`
  font-size: 1.5rem;
`;

export const CloseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: flex-end;
  flex-shrink: 0;
  width: 3rem; /* comfortable touch target */
  height: 3rem;
  margin-right: -0.75rem; /* lines the X up with the menu's right edge */
  padding: 0;
  border: none;
  background: none;
  color: black;
  cursor: pointer;

  &:hover {
    color: #87ceeb;
  }

  &:focus-visible {
    outline: 0.125rem solid #87ceeb;
  }
`;

export const TopContainer = styled.div`
  position: relative;
  width: 100%;
  height: 4rem; /* Give it sufficient height to contain the close icon */
  display: flex;
  justify-content: flex-start; /* Changed from flex-end */
  align-items: center;
  padding: 0.5rem; /* Simplified padding */
  flex-shrink: 0; /* Prevent shrinking */
  box-sizing: border-box; /* Ensure padding is included in width */

  @media screen and (max-width: 31.25rem) { /* 500px */
    height: 4.25rem;
    padding: 0.5rem;
  }

  @media screen and (max-height: 31.25rem) { /* 500px height */
    height: 3.75rem;
    padding: 0.5rem;
  }

  @media screen and (max-width: 26.25rem) { /* 420px */
    height: 4.5rem;
    padding: 0.5rem;
  }
`

export const SidebarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: 0;
`
export const SidebarMenu = styled.nav`
  display: flex;
  flex-direction: column;
  margin-top: clamp(0.5rem, 6vh, 3rem);
`;

export const Underline = styled.hr`
  border: none;
  border-top: 0.0625rem solid #e0e0e0; /* 1px */
  width: 80%;
  margin: 1rem auto;
  opacity: 0.6;
`

// Shared by the page links and the SELECTS dropdown button
const menuRow = css`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  min-height: 3.5rem;
  border-bottom: 1px solid black;
  color: black;
  font-size: 1.25rem;
  letter-spacing: 0.04em;
  transition: color 0.2s ease-in-out;

  &:hover {
    color: #87ceeb;
  }

  &:focus-visible {
    outline: 0.125rem solid #87ceeb;
    outline-offset: 0.125rem;
  }

  @media screen and (max-height: 31.25rem) { /* 500px height, phones held sideways */
    min-height: 3rem;
  }
`;

// Black square marking the current page or filter
const currentMarker = css`
  content: '';
  flex-shrink: 0;
  width: 0.5rem;
  height: 0.5rem;
  margin-left: auto;
  background: black;
`;

const plainButton = css`
  width: 100%;
  padding: 0;
  border: none;
  background: none;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
`;

export const SidebarLink = styled(NavLink)`
  ${menuRow}
  text-decoration: none;

  &.active::after {
    ${currentMarker}
  }
`;

export const SelectsButton = styled.button`
  ${plainButton}
  ${menuRow}
  justify-content: space-between;
`;

export const SelectsArrow = styled(MdKeyboardArrowDown)`
  margin-right: -0.375rem; /* lines the arrow up with the row's right edge */
  font-size: 1.5rem;
  transform: ${({ $isOpen }) => ($isOpen ? 'rotate(180deg)' : 'none')};
  transition: transform 0.2s ease-in-out;
`;

export const FilterList = styled.ul`
  flex-shrink: 0;
  margin: 0;
  padding: 0.5rem 0 0.5rem 1rem;
  border-bottom: 1px solid black;
  list-style: none;

  &[hidden] {
    display: none;
  }
`;

export const FilterButton = styled.button`
  ${plainButton}
  display: flex;
  align-items: center;
  min-height: 2.75rem; /* comfortable touch target */
  color: black;
  font-size: 1rem;

  &[aria-current]::after {
    ${currentMarker}
  }

  &:hover {
    color: #87ceeb;
  }

  &:focus-visible {
    outline: 0.125rem solid #87ceeb;
  }
`;

export const SideBtnWrap = styled.div`
  display: flex;
  justify-content: center;
  padding: 1.5rem 1rem;
  margin-top: auto; /* Push to bottom */
  border-top: 0.0625rem solid #f0f0f0; /* 1px */
`
export const SidebarRoute = styled(Link)`
  border-radius: clamp(1.5rem, 4vw, 3.125rem); /* Fluid border radius */
  background: #01bf71;
  white-space: nowrap;
  padding: clamp(0.875rem, 3vw, 1rem) clamp(2rem, 5vw, 4rem); /* Fluid padding */
  color: #010606;
  font-size: clamp(0.875rem, 3vw, 1.25rem); /* Fluid font size */
  font-weight: 600;
  outline: none;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  text-decoration: none;
  display: inline-block;
  text-align: center;
  min-height: 2.75rem; /* Touch-friendly */
  
  &:hover,
  &:focus {
    background: #00a05d;
    color: #fff;
    transform: translateY(-0.0625rem); /* 1px lift */
    box-shadow: 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1);
    outline: none;
  }

  &:focus-visible {
    box-shadow: 0 0 0 0.125rem #87ceeb, 0 0.25rem 0.5rem rgba(0, 0, 0, 0.1); /* 2px */
  }

  &:active {
    transform: translateY(0);
    background: #009954;
  }

  @media screen and (max-width: 31.25rem) { /* 500px */
    padding: clamp(0.75rem, 2.5vw, 0.875rem) clamp(1.5rem, 4vw, 2.5rem);
    font-size: clamp(0.8125rem, 2.8vw, 1rem); /* 13px - 16px */
    min-height: 2.5rem;
  }

  @media screen and (max-width: 26.25rem) { /* 420px */
    padding: 0.75rem 1.5rem;
    font-size: 0.875rem; /* 14px */
  }
`

export const NavCoCLogo = styled.img`
  height: clamp(4rem, 8vw, 5rem); /* Fluid height: 64px - 80px */
  width: auto;
  margin: 1rem auto;
  display: block;
  object-fit: contain;

  @media screen and (max-width: 31.25rem) { /* 500px */
    height: clamp(3.5rem, 7vw, 4.5rem); /* 56px - 72px */
    margin: 0.875rem auto;
  }

  @media screen and (max-height: 31.25rem) { /* 500px height */
    height: clamp(3rem, 6vw, 4rem); /* 48px - 64px */
    margin: 0.75rem auto;
  }

  @media screen and (max-width: 26.25rem) { /* 420px */
    height: clamp(3.25rem, 6.5vw, 4rem); /* 52px - 64px */
    margin: 0.75rem auto;
  }
`