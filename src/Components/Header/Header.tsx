import Logo from '@/assets/Images/Logo.png';
import NavBar from './NavBar';
import { useState, useEffect } from 'react';
import { SelectedPage } from '@/Components/Shared/Types';

const Header = () => {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home
  );
  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(true);
  const flexBetween = 'flex items-center justify-between';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedPage(SelectedPage.Home);
      }
      if (window.scrollY !== 0) setIsTopOfPage(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`backdrop-blur-xl bg-white/90 border-b border-[#dfeaf4]/90 ${
        isTopOfPage
          ? 'shadow-[0_1px_0_rgba(29,77,133,0.03)]'
          : 'shadow-[0_10px_30px_rgba(29,77,133,0.08)]'
      } transition-all duration-300 fixed top-0 z-30 w-full h-[68px] sm:h-[78px] px-4 sm:px-6 md:px-10 lg:px-14`}
      aria-label="Main header"
    >
      <div className="mx-auto flex h-full w-full max-w-[1320px] items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 rounded focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <img
            className="w-11 sm:w-14 drop-shadow-sm"
            src={Logo}
            alt="Mavintop Hospital Logo"
          />
          <span className="font-bold text-xl sm:text-2xl text-[#1d4d85] tracking-[-0.04em]">
            Mavintop
          </span>
        </a>
        <NavBar
          flexBetween={flexBetween}
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
        />
      </div>
    </header>
  );
};

export default Header;
