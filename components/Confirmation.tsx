import { ReactNode } from 'react';

type ConfirmationProps = {
  children?: ReactNode;
  title?: string;
  confirmText: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const Confirmation = ({
  children,
  title,
  confirmText,
  onConfirm,
  onCancel,
}: ConfirmationProps) => {
  return (
    <section className="fixed top-0 left-0 flex justify-center w-full h-full bg-black/70 z-10">
      <div className="relative w-xl mt-10 mb-auto bg-white rounded-2xl p-5">
        <div className="flex justify-between gap-4 mb-5">
          {title && <h2 className="font-bold text-xl">{title}</h2>}
        </div>
        {children}
        <footer>
          <button onClick={onConfirm} className="button">
            {confirmText}
          </button>
          <button onClick={onCancel} className="button">
            Cancel
          </button>
        </footer>
      </div>
    </section>
  );
};

export default Confirmation;
