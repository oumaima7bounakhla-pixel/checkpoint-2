import product from "../product";

const Image = () => {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="img-fluid rounded mb-3"
      style={{ maxHeight: "250px", objectFit: "cover" }}
    />
  );
};

export default Image;


