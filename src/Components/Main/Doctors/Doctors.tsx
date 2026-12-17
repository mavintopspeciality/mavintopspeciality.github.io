import { DoctorsData } from '@/Components/Shared/Consts';
import SectionWrapper from '../SectionWrapper';
import Doctor from './Doctor';
import { Helmet } from 'react-helmet-async';

const Doctors = () => {
  return (
    <>
      <Helmet>
        <title>Mavintop | Mavintop Hospital Davanagere - Maternal & Child Health, Infertility Care</title>
        <meta name="description" content="Mavintop Hospital (mavintop) in Davanagere, Karnataka, is the top choice for maternal and child health, infertility care, gynecology, pediatrics, and advanced medical services. Trusted since 2010. Visit https://www.mavintophospital.com/ for the best care." />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <SectionWrapper id="doctors">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#128ef3]">Specialist team</p>
          <h3 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#18324f]">
            {DoctorsData.heading}
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 animate-fadeInUp">
          {DoctorsData.doctors.map((doctor, index) => (
            <div
              key={index}
              className="p-3 sm:p-4 border border-[#dfeaf4] rounded-[1.75rem] shadow-[0_16px_45px_rgba(29,77,133,0.08)] hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(29,77,133,0.12)] transition-all duration-300 w-full min-h-[350px] bg-white/90"
            >
              <Doctor doc={doctor} />
            </div>
          ))}
        </div>
        <img
          className="m-auto max-w-full h-auto mt-10 sm:mt-14 rounded-[2rem] border border-[#dfeaf4] shadow-[0_20px_55px_rgba(29,77,133,0.10)] animate-fadeIn"
          src={DoctorsData.img}
          alt="Mavintop Hospital specialist team"
          loading="lazy"
          decoding="async"
        />
      </SectionWrapper>
    </>
  );
};

export default Doctors;
