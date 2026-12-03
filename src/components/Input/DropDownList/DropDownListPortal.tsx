import { createPortal } from 'react-dom';
import { ReactNode } from 'react';

interface IDropDownListPortal {
  children: ReactNode;
  usePortal: boolean;
}

const DropDownListPortal = ({ usePortal, children }: IDropDownListPortal) => {
  return usePortal ? createPortal(
    children,
    document.body
  ) : <>
    {children}
  </>
};

export default DropDownListPortal;