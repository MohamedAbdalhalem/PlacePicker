import { useEffect,  useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = function({ children ,open , ...props }) {
  const dialog = useRef();

  useEffect(() => {
    if(open) {
      dialog.current.showModal();
    }else{
      dialog.current.close();
    }
  },[open])  

  return createPortal(
    <dialog className="modal" ref={dialog} {...props} >
      {open ? children : null}
    </dialog>,
    document.getElementById('modal')
  );
};

export default Modal;
