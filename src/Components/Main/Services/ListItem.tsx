type Props = {
  text: string;
};

const ListItem = ({ text }: Props) => {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed sm:text-base text-[#52677d]">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#128ef3]" />
      <p>{text}</p>
    </li>
  );
};

export default ListItem;
