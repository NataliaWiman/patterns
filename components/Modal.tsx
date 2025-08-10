import { ReactNode } from 'react';
import Icon from './Icon';

type ModalProps = {
  children?: ReactNode;
  title?: string;
  onClose: () => void;
};

const Modal = ({ children, title, onClose }: ModalProps) => {
  return (
    <section className="fixed top-0 left-0 flex justify-center w-full h-full bg-black/70 z-10">
      <div className="relative w-xl mt-10 mb-auto bg-white rounded-2xl p-5">
        <div className="flex justify-between gap-4 mb-5">
          {title && <h2 className="font-bold text-xl">{title}</h2>}
          <button
            onClick={onClose}
            className="flex justify-center items-center w-7 h-7 cursor-pointer"
          >
            <Icon name="close" className="w-6 h-6" />
          </button>
        </div>
        {children}
      </div>
    </section>
  );
};

export default Modal;
