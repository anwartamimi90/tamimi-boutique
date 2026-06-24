const ServiceCard = ({ title, price, description, onOrderClick }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-300">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <div className="flex justify-between items-center">
        <span className="text-blue-600 font-semibold">{price} $</span>
        <button
          onClick={onOrderClick}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-blue-700"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
