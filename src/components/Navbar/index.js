import React from "react";
import img1 from "../../Logos/COC_Logo_White_ScaledDown.png";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { useState, useEffect, useRef } from "react";
import { animateScroll as scroll } from "react-scroll";
import { FaBars } from "react-icons/fa";
import { animated, useSpring } from 'react-spring';
import "./nav.css";
import { galleryFilters } from "../Gallery/filters";

import {
  Nav,
  NavbarContainer,
  NavItem,
  NavLink1,
  NavLink2,
  NavLink3,
  NavMenu,
  MobileIcon,
  NavCoCLogo,
  Column1,
  Column2,
  Column3,
  Column4,
  Column5,
  DropArrow,
  DropDown,
  DropListItem,
  DropUl,
  AnimatedDropDown,
} from "./Navbar_Components";
/*href ={`${process.env.PUBLIC_URL}/`} 
href = {`${process.env.PUBLIC_URL}/about`}
 href = {`${process.env.PUBLIC_URL}/contact`}
*/
const Navbar = ({ toggle }) => {
  const navigate = useNavigate();
  const [selectedKeyword, setSelectedKeyword] = useState(null);
  const dropdownRef = useRef(null);

  const handleClick = (keyword) => {
    // Navigate to Gallery and pass the selected keyword
    navigate("/", { state: { selectedKeyword: keyword } });
  };

  const handleReset = () => {
    // Navigate to Gallery and pass the selected keyword
    console.log("Resetting keyword");
    navigate("/", { state: { selectedKeyword: "All" } });
  };

  const toggleHome = () => {
    scroll.scrollToTop();
  };

  const [isOpen, setIsOpen] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  
  const handleDrop = () => {
    console.log("handleDrop called, current isOpen:", isOpen); // Debug log
    if (!isOpen) {
      setShouldRender(true);
      // Small delay to ensure component is mounted before animation
      setTimeout(() => setIsOpen(true), 10);
    } else {
      setIsOpen(false);
    }
  };

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);
 
  const animation = useSpring({
    config: { tension: 300, friction: 30 }, // Better animation config
    transform: isOpen ? "translate3D(0,0,0)" : "translate3D(0,-10px,0)",
    opacity: isOpen ? 1 : 0,
    scale: isOpen ? 1 : 0.95,
    from: { opacity: 0, transform: "translate3D(0,-10px,0)", scale: 0.95 },
    onRest: () => {
      if (!isOpen) {
        setShouldRender(false);
      }
    }
  });
  return (
    <>
      <Nav>
        <NavbarContainer>
          <Column1 />
          <Column2>
            <Link to="/">
              <NavCoCLogo src={img1} />
            </Link>
          </Column2>
          <Column3 />
          <Column4>
            <MobileIcon type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={toggle}>
              <FaBars />
            </MobileIcon>
            <NavMenu>
              <NavItem ref={dropdownRef}>
                <NavLink1  onClick={handleDrop} >SELECT WORKS</NavLink1>
                  

                {shouldRender && (<AnimatedDropDown style={animation}>
        <DropUl>
          {galleryFilters.map(({ label, keyword }) => (
            <DropListItem key={keyword} onClick={() => { handleClick(keyword); handleDrop(); }}>
              {label}
            </DropListItem>
          ))}
        </DropUl>
  </AnimatedDropDown>)}
                
              </NavItem>
              <NavItem>
                <NavLink2 to="about">ABOUT</NavLink2>
              </NavItem>
              <NavItem>
                <NavLink3 to="contact">CONTACT</NavLink3>
              </NavItem>
            </NavMenu>
          </Column4>
          <Column5 />
        </NavbarContainer>
      </Nav>
     
    </>
  );
};

export default Navbar;
