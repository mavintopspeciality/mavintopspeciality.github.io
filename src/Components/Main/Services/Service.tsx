import { SelectedService } from '@/Components/Shared/Types';

type Props = {
  SelectService: string;
  setSelectService: (value: SelectedService) => void;
  index: number;
  service: {
    img: string;
    title: string;
  };
};

const Service = ({ SelectService, setSelectService, index, service }: Props) => {
  const lowerCaseService = service.title
    .toLowerCase()
    .replace(/\s+/g, '') as SelectedService;

  const isSelected = SelectService === lowerCaseService;

  return (
    <button
      type="button"
      onClick={() => setSelectService(lowerCaseService)}
      aria-pressed={isSelected}
      className={`group w-full cursor-pointer rounded-2xl border px-3 py-3 text-left transition-all duration-300 sm:px-4 sm:py-4 ${
        isSelected
          ? 'border-[#128ef3] bg-[#128ef3] text-white shadow-[0_12px_28px_rgba(18,142,243,0.20)]'
          : 'border-[#dfeaf4] bg-white text-[#18324f] shadow-sm hover:-translate-y-0.5 hover:border-[#75c6fc] hover:shadow-md'
      } focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
    >
      <span className="flex items-center gap-3">
        <span
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
            isSelected ? 'bg-white/15' : 'bg-[#edf6ff]'
          }`}
        >
          <img className="h-8 w-8 object-contain" src={service.img} alt="" />
        </span>

        <span className="min-w-0 flex-1">
          <span
            className={`block text-[0.65rem] font-bold uppercase tracking-[0.16em] ${
              isSelected ? 'text-blue-100' : 'text-[#8aa1b8]'
            }`}
          >
            0{index + 1}
          </span>
          <span className="mt-0.5 block text-sm font-bold sm:text-base">
            {service.title}
          </span>
        </span>

        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
            isSelected
              ? 'border-white/30 bg-white/15 text-white'
              : 'border-[#dfeaf4] bg-[#f7fbff] text-[#128ef3] group-hover:border-[#75c6fc]'
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[2.2]">
            <path d="m9 5 7 7-7 7" />
          </svg>
        </span>
      </span>
    </button>
  );
};

export default Service;
