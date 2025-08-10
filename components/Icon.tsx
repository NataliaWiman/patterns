import CloseIcon from './icons/Close';

const icons = {
  close: CloseIcon,
};

const Icon = (props: {
  name: keyof typeof icons;
  className?: string;
  stroke?: string;
}) => {
  const SelectedIcon = icons[props.name];
  if (!SelectedIcon) return null;

  return <SelectedIcon className={`${props.className || 'text-inherit'}`} />;
};

export default Icon;
