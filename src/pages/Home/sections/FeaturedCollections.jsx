import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addToCart, openCart } from "../../../store/cartSlice";
import toast from "react-hot-toast";
import royalBlue from "../../../assets/royal-blue.jpg";

const collections = [
  {
    id: 1,
    title: "The Royal Navy",
    category: "Bespoke Suit",
    price: 45000,
    image: royalBlue,
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Classic Charcoal",
    category: "Business Suit",
    price: 38000,
    image: royalBlue,
    tag: "New",
  },
  {
    id: 3,
    title: "The Ivory Sherwani",
    category: "Wedding Collection",
    price: 65000,
    image: royalBlue,
    tag: "Premium",
  },
  {
    id: 4,
    title: "Midnight Slim Fit",
    category: "Evening Wear",
    price: 42000,
    image: royalBlue,
    tag: null,
  },
];

export default function FeaturedCollections() {
  const dispatch = useDispatch();

  const handleAddToCart = (item) => {
    dispatch(
      addToCart({
        id: item.id,
        name: item.title,
        price: item.price,
        image: item.image,
        category: item.category,
      }),
    );
    dispatch(openCart());
    toast.success(`${item.title} added to cart!`);
  };

  return (
    <section className="featured section-padding">
      <div className="container">
        <div className="featured__header">
          <div>
            <span className="section-label">Curated Pieces</span>
            <h2 className="section-title">
              Featured <em>Collections</em>
            </h2>
            <div className="divider-gold" />
          </div>
          <Link to="/collections" className="btn btn-outline">
            View All <FiArrowRight size={16} />
          </Link>
        </div>

        <div className="featured__grid">
          {collections.map((item) => (
            <div key={item.id} className="collection-card">
              <div className="collection-card__image">
                <img src={item.image} alt={item.title} loading="lazy" />
                {item.tag && (
                  <span className="collection-card__tag">{item.tag}</span>
                )}
                <div className="collection-card__overlay">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(item)}
                  >
                    Add to Cart
                  </button>
                  <Link to="/booking" className="btn btn-outline">
                    Book Custom
                  </Link>
                </div>
              </div>
              <div className="collection-card__info">
                <span className="collection-card__category">
                  {item.category}
                </span>
                <h3 className="collection-card__title">{item.title}</h3>
                <p className="collection-card__price">
                  Starting ₹{item.price.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
