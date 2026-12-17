import { ServicesData } from '@/Components/Shared/Consts';
import Service from './Service';
import { useState } from 'react';
import { SelectedService } from '@/Components/Shared/Types';
import ListItem from './ListItem';
import Banner1 from './Banner1';
import SectionWrapper from '../SectionWrapper';
import { Helmet } from 'react-helmet-async';

const Services = () => {
  const [selectedService, setSelectedService] = useState<SelectedService>(
    SelectedService.Inpatient
  );

  const selectedServiceData = ServicesData.find(
    (service) => service.id === selectedService
  );

  return (
    <>
      <Helmet>
        <title>Mavintop | Mavintop Hospital Davanagere - Maternal & Child Health, Infertility Care</title>
        <meta name="description" content="Mavintop Hospital (mavintop) in Davanagere, Karnataka, is the top choice for maternal and child health, infertility care, gynecology, pediatrics, and advanced medical services. Trusted since 2010. Visit https://www.mavintophospital.com/ for the best care." />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <SectionWrapper id="services">
        <div className="mb-10 sm:mb-14 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#128ef3]">
            Care, clearly organized
          </p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#18324f]">
            Services
          </h2>
        </div>
        <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-5 sm:gap-6 animate-fadeInUp rounded-[2rem] border border-[#dfeaf4] bg-white/75 p-4 sm:p-6 shadow-[0_20px_60px_rgba(29,77,133,0.08)]">
          {/* Service Cards */}
          <div className="w-full grid grid-cols-1 gap-3 self-stretch" role="tablist" aria-label="Hospital services">
            {ServicesData?.map((service, index) => (
              <Service
                key={index}
                index={index}
                service={service}
                SelectService={selectedService}
                setSelectService={setSelectedService}
              />
            ))}
          </div>
          {/* Service Details Panel */}
          <div className="w-full flex flex-col justify-center items-center">
            <div className="w-full h-full bg-[#f4f9fd] rounded-[1.5rem] border border-[#dfeaf4] p-5 sm:p-8 transition-all min-h-[20rem]">
              <p className="mb-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#128ef3]">Selected service</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mb-5 text-[#18324f] text-left">
                {selectedServiceData?.heading}
              </h3>
              <div className="min-h-[12rem]">
                {selectedServiceData?.subheading && (
                  <h4 className="text-base sm:text-lg font-semibold mb-3 text-[#52677d] text-left">
                    {selectedServiceData.subheading}
                  </h4>
                )}
                <ul className="grid grid-cols-1 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
                  {selectedServiceData?.texts.map((text, index) => (
                    <ListItem key={index} text={text} />
                  ))}
                </ul>
                {selectedServiceData?.subheading1 && (
                  <>
                    <h4 className="text-base sm:text-lg font-semibold mb-2 sm:mb-3 text-[#52677d] text-left">
                      {selectedServiceData.subheading1}
                    </h4>
                    <ul className="grid grid-cols-1 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
                      {selectedServiceData.texts1.map((text, index) => (
                        <ListItem key={index} text={text} />
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <Banner1 />
      </SectionWrapper>
    </>
  );
};

export default Services;
