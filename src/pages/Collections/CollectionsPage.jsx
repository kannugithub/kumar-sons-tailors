import { useDispatch, useSelector } from "react-redux";
import { setFilter, selectActiveFilter } from "../../store/uiSlice";
import { addToCart, openCart } from "../../store/cartSlice";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./CollectionsPage.scss";
import royalBlue from "../../assets/royal-blue.jpg";

const filters = ["All", "Suits", "Wedding", "Shirts", "Ethnic", "Accessories"];

const collections = [
  {
    id: 1,
    title: "The Royal Navy Suit",
    category: "Suits",
    price: 45000,
    image: royalBlue,
    tag: "Bestseller",
  },
  {
    id: 2,
    title: "Classic Charcoal",
    category: "Suits",
    price: 38000,
    image: royalBlue,
    tag: "New",
  },
  {
    id: 3,
    title: "The Ivory Sherwani",
    category: "Wedding",
    price: 65000,
    image: royalBlue,
    tag: "Premium",
  },
  {
    id: 4,
    title: "Midnight Slim Fit",
    category: "Suits",
    price: 42000,
    image: royalBlue,
    tag: null,
  },
  {
    id: 5,
    title: "Pearl White Bandhgala",
    category: "Ethnic",
    price: 32000,
    image: royalBlue,
    tag: "Exclusive",
  },
  {
    id: 6,
    title: "Linen Summer Suit",
    category: "Suits",
    price: 28000,
    image: royalBlue,
    tag: null,
  },
  {
    id: 7,
    title: "Egyptian Cotton Shirt",
    category: "Shirts",
    price: 6500,
    image: royalBlue,
    tag: "New",
  },
  {
    id: 8,
    title: "Gold Silk Pocket Square",
    category: "Accessories",
    price: 1800,
    image: royalBlue,
    tag: null,
  },
  {
    id: 9,
    title: "Burgundy Bandhgala",
    category: "Ethnic",
    price: 34000,
    image: royalBlue,
    tag: null,
  },
  {
    id: 10,
    title: "Italian Wool Overcoat",
    category: "Suits",
    price: 55000,
    image: royalBlue,
    tag: "Premium",
  },
  {
    id: 11,
    title: "Tuxedo Ensemble",
    category: "Wedding",
    price: 58000,
    image: royalBlue,
    tag: "Bestseller",
  },
  {
    id: 12,
    title: "Striped Oxford Shirt",
    category: "Shirts",
    price: 5200,
    image: royalBlue,
    tag: null,
  },
];

export default function CollectionsPage() {
  const dispatch = useDispatch();
  const activeFilter = useSelector(selectActiveFilter);

  const filtered =
    activeFilter === "all"
      ? collections
      : collections.filter(
          (c) => c.category.toLowerCase() === activeFilter.toLowerCase(),
        );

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
    <div className="collections-page">
      <div className="page-hero">
        <div
          className="page-hero__bg"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')`,
          }}
        />
        <div className="page-hero__overlay" />
        <div className="container page-hero__content">
          <span className="section-label">Curated Excellence</span>
          <h1 className="page-hero__title">Our Collections</h1>
          <div className="divider-gold" />
          <p className="page-hero__subtitle">
            Explore our finest bespoke pieces and ready-to-customize
            collections.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: "4rem 2rem" }}>
        <div className="collections-filter">
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn${activeFilter === f.toLowerCase() || (activeFilter === "all" && f === "All") ? " active" : ""}`}
              onClick={() =>
                dispatch(setFilter(f === "All" ? "all" : f.toLowerCase()))
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="collections-grid">
          {filtered.map((item) => (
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

        {filtered.length === 0 && (
          <div className="collections-empty">
            <p>No items found in this category yet.</p>
            <button
              className="btn btn-outline"
              onClick={() => dispatch(setFilter("all"))}
            >
              View All
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
