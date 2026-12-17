type Props = { id: string; children: React.ReactNode };

const SectionWrapper = ({ id, children }: Props) => {
  return (
    <section
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-0 pb-14 pt-20 animate-fadeIn sm:px-2 sm:pb-20 sm:pt-28 md:px-4"
      id={id}
      tabIndex={-1}
      aria-label={id.charAt(0).toUpperCase() + id.slice(1) + ' section'}
    >
      {children}
    </section>
  );
};

export default SectionWrapper;
