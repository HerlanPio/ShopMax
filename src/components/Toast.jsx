import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Toast = () => {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className={`toast ${toast.type === 'success' ? 'toast-success' : ''}`}>
        {toast.type === 'success' ? (
          <Check size={20} className="toast-icon" />
        ) : (
          <X size={20} className="toast-icon" />
        )}
        <span className="toast-message">{toast.message}</span>
      </div>
    </div>
  );
};

export default Toast;
