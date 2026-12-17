type Props = {
  doc: {
    img: string;
    name: string;
    job: string;
  };
};

const Doctor = ({ doc }: Props) => {
  return (
    <div className="flex h-full flex-col items-center">
      <div className="h-[240px] w-full overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-[#edf5fb] to-[#f7fbfe] sm:h-[260px] lg:h-[220px]">
        <img className="h-full w-full object-cover object-top [backface-visibility:hidden] [transform:translateZ(0)] transition-transform duration-500 hover:scale-[1.03]" src={doc.img} alt={doc.name} loading="lazy" decoding="async" />
      </div>
      <div className="w-full px-3 pb-3 pt-5 text-center">
        <h5 className="text-base font-bold leading-snug text-[#1d4d85] sm:text-lg">{doc.name}</h5>
        {doc.job && <p className="mt-2 text-sm leading-relaxed text-[#64748b]">{doc.job}</p>}
      </div>
    </div>
  );
};

export default Doctor;
