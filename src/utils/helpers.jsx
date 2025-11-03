export const formatPrice = (price) => {
  return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
};

export const calculateTotal = (cart) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const delivery = subtotal >= 1000000 ? 0 : 50000;
  return {
    subtotal,
    delivery,
    total: subtotal + delivery
  };
};

export const getCategoryProducts = (products, category) => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};