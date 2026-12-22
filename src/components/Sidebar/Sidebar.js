import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { galleryFilters } from "../Gallery/filters";
import {
  Backdrop,
  SidebarContainer,
  CloseButton,
  CloseIcon,
  SidebarMenu,
  SidebarLink,
  SelectsButton,
  SelectsArrow,
  FilterList,
  FilterButton,
} from "./Sidebar_Components";

// Slide-in menu for screens 768px and narrower.
const Sidebar = ({ isOpen, toggle }) => {
  const closeRef = useRef(null);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  const { pathname, state } = useLocation();
  // The filter in use, if the gallery is the current page
  const activeFilter = pathname === "/" ? state?.selectedKeyword || "All" : null;

  const chooseFilter = (keyword) => {
    navigate("/", { state: { selectedKeyword: keyword } });
    window.scrollTo(0, 0);
    toggle();
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page scrolling behind the menu
    closeRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event) => {
      if (event.key === "Escape") toggle();
    };
    // The menu is hidden above 768px, so don't leave it open (and the page locked)
    const handleResize = () => {
      if (window.innerWidth > 768) toggle();
    };
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.({ preventScroll: true });
      setShowFilters(false); // start collapsed next time
    };
  }, [isOpen, toggle]);

  return (
    <>
      <Backdrop $isOpen={isOpen} onClick={toggle} data-testid="menu-backdrop" />
      <SidebarContainer
        $isOpen={isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <CloseButton ref={closeRef} type="button" aria-label="Close menu" onClick={toggle}>
          <CloseIcon aria-hidden="true" />
        </CloseButton>
        <SidebarMenu>
          <SelectsButton
            type="button"
            aria-expanded={showFilters}
            aria-controls="menu-filters"
            onClick={() => setShowFilters((shown) => !shown)}
          >
            SELECTS
            <SelectsArrow $isOpen={showFilters} aria-hidden="true" />
          </SelectsButton>
          <FilterList id="menu-filters" hidden={!showFilters}>
            {galleryFilters.map(({ label, keyword }) => (
              <li key={keyword}>
                <FilterButton
                  type="button"
                  aria-current={keyword === activeFilter ? "true" : undefined}
                  onClick={() => chooseFilter(keyword)}
                >
                  {label}
                </FilterButton>
              </li>
            ))}
          </FilterList>
          <SidebarLink to="/about" onClick={toggle}>ABOUT</SidebarLink>
          <SidebarLink to="/contact" onClick={toggle}>CONTACT</SidebarLink>
        </SidebarMenu>
      </SidebarContainer>
    </>
  );
};

export default Sidebar;
