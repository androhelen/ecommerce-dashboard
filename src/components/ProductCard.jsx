const ProductCard = ({ product }) => {
  return (
    <div className="w-70 bg-white shadow-lg rounded-xl overflow-hidden p-4 hover:scale-105 transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-40 object-cover rounded-lg"
      />

      <h2 className="text-lg font-bold mt-3">{product.title}</h2>
      <p className="text-gray-600">Category: {product.category}</p>
      <p className="text-green-700 font-semibold">₹{product.price}</p>

      {product.inStock ? (
        <p className="text-green-600 font-bold mt-2">Available ✅</p>
      ) : (
        <p className="text-red-600 font-bold mt-2">Sold Out ❌</p>
      )}

      {product.price > 1000 && (
        <p className="text-yellow-600 font-bold mt-2">⭐ Expensive Product</p>
      )}
    </div>
  );
};

export default ProductCard;
