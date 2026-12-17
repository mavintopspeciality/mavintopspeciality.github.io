import { Bars3Icon, XMarkIcon } from '@heroicons/react/20/solid';
import { SelectedPage } from '@/Components/Shared/Types';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import useMediaQuery from '@/Hooks/useMediaQuery';

import Links from './Links';

type Props = {
  flexBetween: string;
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
};

const NavBar = ({ flexBetween, selectedPage, setSelectedPage }: Props) => {
  const [isMenuToggled, setIsMenuToggled] = useState<boolean>(false);
  const isAboveMediumScreens = useMediaQuery('(min-width: 900px)');

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuToggled ? 'hidden' : previousOverflow;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuToggled]);

  useEffect(() => {
    if (!isMenuToggled) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuToggled(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuToggled]);

  const closeMenu = () => setIsMenuToggled(false);

  return (
    <nav aria-label="Primary navigation">
      {isAboveMediumScreens && (
        <div className={`${flexBetween} lg:gap-28 gap-20`}>
          <div className={`${flexBetween} rounded-full border border-[#dfeaf4] bg-white/90 px-2 py-1.5 shadow-[0_8px_24px_rgba(29,77,133,0.06)]`}>
            <div className={`${flexBetween} gap-1`}>
              <Links
                selectedPage={selectedPage}
                setSelectedPage={setSelectedPage}
              />
            </div>
          </div>
        </div>
      )}
      {!isAboveMediumScreens && (
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isMenuToggled}
          onClick={() => setIsMenuToggled(true)}
          className="grid h-11 w-11 place-items-center rounded-xl border border-[#dfeaf4] bg-white text-[#1d4d85] shadow-sm"
        >
          <Bars3Icon className="h-6 w-6" />
        </button>
      )}

      {!isAboveMediumScreens && isMenuToggled && createPortal(
        <div className="fixed inset-0 z-[100] bg-[#18324f]/45 backdrop-blur-sm" onClick={closeMenu} role="presentation">
          <aside
            className="ml-auto flex h-[100dvh] w-[min(86vw,360px)] flex-col overflow-y-auto bg-white px-5 pb-8 pt-4 shadow-[-20px_0_50px_rgba(29,77,133,0.18)]"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-10 flex items-center justify-between border-b border-[#edf3f8] pb-4">
              <p className="font-bold text-[#1d4d85]">Explore Mavintop</p>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={closeMenu}
                className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf5fb] text-[#1d4d85]"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {['Home', 'Services', 'Doctors', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={closeMenu}
                  className="rounded-2xl px-5 py-4 text-lg font-bold text-[#1d4d85] hover:bg-[#edf6ff] hover:text-[#128ef3]"
                >
                  {item}
                </a>
              ))}
            </div>

            <a
              href="tel:08192222266"
              className="mt-auto flex min-h-12 items-center justify-center rounded-full bg-[#128ef3] px-5 py-3 font-bold text-white shadow-[0_12px_28px_rgba(18,142,243,0.22)]"
            >
              Call 08192-222266
            </a>
          </aside>
        </div>,
        document.body
      )}
    </nav>
  );
};

export default NavBar;
