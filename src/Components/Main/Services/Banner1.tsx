import { Banner1Data } from '@/Components/Shared/Consts';
import ListItem from './ListItem';

const Banner1 = () => {
  return (
    <div className="grid sm:grid-cols-[1.1fr_0.9fr] items-center gap-8 md:gap-12 mt-16 sm:mt-20 w-full rounded-[2rem] border border-[#dfeaf4] bg-white/80 p-6 sm:p-8 shadow-[0_20px_55px_rgba(29,77,133,0.08)]">
      <div className="max-w-md w-full">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#128ef3]">
          Patient care
        </p>
        <h3 className="font-display text-3xl md:text-4xl lg:text-5xl leading-[1.05] mb-6 text-[#18324f]">
          {Banner1Data.heading}
        </h3>
        <ul className="gap-3 flex flex-col">
          {Banner1Data.texts.map((text, index) => (
            <ListItem key={index} text={text} />
          ))}
        </ul>
      </div>
      <div className="bg-[#edf5fb] rounded-[1.5rem] p-4 sm:p-6 w-full flex items-center justify-center overflow-hidden">
        <img
          src={Banner1Data.img}
          alt="Mavintop Hospital specialist doctors and comprehensive medical care"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default Banner1;
