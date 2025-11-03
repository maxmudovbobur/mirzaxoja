import { useCart } from './CartContext';

export const useCartFunctions = () => {
  const cart = useCart();
  return cart;
};