import { FooterData } from '../Shared/Consts';
import ContactDiv from './ContactDiv';

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-[#d8e7f3] bg-[#edf5fb] px-5 pb-8 pt-12 sm:mt-20 sm:px-8 sm:pt-16 lg:px-16">
      <div className="mx-auto grid max-w-[1250px] gap-10 md:grid-cols-[1.15fr_0.85fr_0.9fr] lg:gap-14">
        <div className="text-center md:text-left">
          <div className="mb-5 flex items-center justify-center gap-3 md:justify-start">
            <img className="drop-shadow-md" width={48} src={FooterData.logo} alt="Mavintop Hospital" />
            <div>
              <p className="text-xl font-bold tracking-tight text-[#18324f]">Mavintop Hospital</p>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.14em] text-[#128ef3]">
                Care begins with life
              </p>
            </div>
          </div>
          <div className="space-y-1 text-sm leading-relaxed text-[#52677d]">
            {FooterData.addresses.map((address, index) => (
              <p key={index}>{address}</p>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-center gap-2 md:items-start">
            <a className="font-bold text-[#1d4d85] hover:text-[#128ef3]" href={`tel:${FooterData.phone}`}>
              {FooterData.phone}
            </a>
            <a
              className="break-all text-sm font-semibold text-[#52677d] hover:text-[#128ef3]"
              href={`mailto:${FooterData.email}`}
            >
              {FooterData.email}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-center md:text-left">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-[#18324f]">Departments</p>
            <ul className="space-y-2.5 text-sm text-[#52677d]">
              {FooterData.departments.slice(0, 6).map((department, index) => (
                <li key={index}>{department}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.12em] text-[#18324f]">Explore</p>
            <ul className="space-y-2.5 text-sm font-semibold text-[#52677d]">
              {FooterData.links.map((link, index) => (
                <li key={index}>
                  <a className="hover:text-[#128ef3]" href={`#${String(link).toLowerCase()}`}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactDiv />
      </div>
      <div className="mx-auto mt-10 max-w-[1250px] border-t border-[#d8e7f3] pt-6 text-center text-xs text-[#64748b]">
        &copy; {new Date().getFullYear()} Mavintop Hospital. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
