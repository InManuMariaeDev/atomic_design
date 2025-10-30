// src/components/organisms/Header.jsx
import Image from "../../atoms/Image/Image";
import logoImage from '../../../assets/logo.png';
import {Link } from "react-router-dom";
const Header = () => (
  <header className="z-50 fixed top-0 bg-violet-300  font-bold text-xl flex items-center text-violet-800 w-full">

      <Image src={logoImage} alt="logo" classname="w-[100px] h-[75px]" link="Link"/>

 RAPIDFEED
  </header>
);

export default Header;
