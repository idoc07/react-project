import { useState } from 'react';
import { Link } from 'react-router';
import type { SnackItem, SnackSize, SnackCategory } from '../types/snack';
import { useSnacksCart } from '../hooks/useSnacksCart';
import { usePersonalList } from '../hooks/usePersonalList';
import './SnacksPage.css';

const MENU_ITEMS: SnackItem[] = [
  {
    id: 'classic-popcorn',
    name: 'Classic Salted Popcorn',
    description: 'Freshly popped, warm and lightly salted.',
    category: 'popcorn',
    emoji: '🍿',
    prices: { S: 22, M: 28, L: 34 },
  },
  {
    id: 'caramel-popcorn',
    name: 'Sweet Caramel Popcorn',
    description: 'Crunchy popcorn coated with rich golden caramel.',
    category: 'popcorn',
    emoji: '🍯',
    prices: { S: 26, M: 32, L: 38 },
  },
  {
    id: 'cheddar-popcorn',
    name: 'Cheddar Cheese Popcorn',
    description: 'Savory popcorn seasoned with sharp cheddar.',
    category: 'popcorn',
    emoji: '🧀',
    prices: { S: 26, M: 32, L: 38 },
  },
  {
    id: 'cola',
    name: 'Coca-Cola / Zero',
    description: 'Ice-cold fountain soda with ice.',
    category: 'drinks',
    emoji: '🥤',
    prices: { S: 14, M: 18, L: 22 },
  },
  {
    id: 'slushie',
    name: 'Berry Slushie',
    description: 'Frozen wild berry crushed ice drink.',
    category: 'drinks',
    emoji: '🍧',
    prices: { S: 16, M: 20, L: 24 },
  },
  {
    id: 'mineral-water',
    name: 'Mineral Water',
    description: 'Chilled bottle of spring water.',
    category: 'drinks',
    emoji: '💧',
    prices: { S: 10, M: 12, L: 15 },
  },
  {
    id: 'solo-combo',
    name: 'Solo Movie Combo',
    description: '1 Popcorn + 1 Drink of your choice.',
    category: 'combos',
    emoji: '🎬',
    prices: { S: 32, M: 40, L: 48 },
  },
  {
    id: 'couple-combo',
    name: 'Couple Combo',
    description: '1 Giant Popcorn to share + 2 Drinks.',
    category: 'combos',
    emoji: '🎟️',
    prices: { S: 48, M: 58, L: 68 },
  },
];

function SnackCard({
  item,
  onAdd,
}: {
  item: SnackItem;
  onAdd: (item: SnackItem, size: SnackSize) => void;
}) {
  const [selectedSize, setSelectedSize] = useState<SnackSize>('M');

  return (
    <div className='snack-card'>
      <div className='snack-emoji'>{item.emoji}</div>
      <h3 className='snack-name'>{item.name}</h3>
      <p className='snack-desc'>{item.description}</p>

      <div className='size-selector'>
        {(['S', 'M', 'L'] as SnackSize[]).map((size) => (
          <button
            key={size}
            type='button'
            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
            onClick={() => setSelectedSize(size)}
          >
            {size}
          </button>
        ))}
      </div>

      <div className='snack-footer'>
        <span className='snack-price'>₪{item.prices[selectedSize]}</span>
        <button
          type='button'
          className='add-snack-btn'
          onClick={() => onAdd(item, selectedSize)}
        >
          + Add
        </button>
      </div>
    </div>
  );
}

export function SnacksPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | SnackCategory>('all');
  const [selectedMovieId, setSelectedMovieId] = useState<string>('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedMovieTitle, setConfirmedMovieTitle] = useState<string | null>(null);

  const { cart, totalItemsCount, totalPrice, addToCart, updateQuantity, clearCart } =
    useSnacksCart();
  const { personalList } = usePersonalList();

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: SnackItem, size: SnackSize) => {
    setOrderConfirmed(false);
    setConfirmedMovieTitle(null);
    addToCart(item, size);
  };

  const handleCheckout = () => {
    const chosenMovie = personalList.find((movie) => String(movie.id) === selectedMovieId);
    setConfirmedMovieTitle(chosenMovie ? chosenMovie.title : null);
    setOrderConfirmed(true);
    clearCart();
  };

  return (
    <div className='snacks-page'>
      <title>Popcorn & Drinks</title>

      <div className='snacks-layout'>
        {/* חלק שמאלי: התפריט */}
        <div className='menu-section'>
          <h2>🍿 Cinema Snacks & Drinks</h2>

          <div className='category-tabs'>
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'popcorn', label: 'Popcorn' },
                { id: 'drinks', label: 'Drinks' },
                { id: 'combos', label: 'Combos' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type='button'
                className={`category-tab ${activeCategory === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className='snacks-grid'>
            {filteredItems.map((item) => (
              <SnackCard key={item.id} item={item} onAdd={handleAdd} />
            ))}
          </div>
        </div>

        {/* חלק ימני: עגלת הקניות */}
        <aside className='cart-section'>
          <h3>Your Order ({totalItemsCount})</h3>

          {orderConfirmed && (
            <div className='order-success'>
              🎉 Order confirmed! Enjoy{' '}
              {confirmedMovieTitle ? <strong>{confirmedMovieTitle}</strong> : 'your movie'}!
            </div>
          )}

          {cart.length === 0 ? (
            <p className='empty-cart'>Your cart is empty. Pick some snacks!</p>
          ) : (
            <>
              <div className='cart-items'>
                {cart.map((item) => (
                  <div className='cart-item' key={item.cartId}>
                    <div className='cart-item-info'>
                      <strong>
                        {item.emoji} {item.name} ({item.size})
                      </strong>
                      <span className='cart-item-price'>
                        ₪{item.unitPrice * item.quantity}
                      </span>
                    </div>

                    <div className='quantity-controls'>
                      <button
                        type='button'
                        onClick={() => updateQuantity(item.cartId, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type='button'
                        onClick={() => updateQuantity(item.cartId, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* בחירת סרט מהרשימה האישית */}
              <div className='movie-selector-box'>
                <label htmlFor='movie-for-snacks'>Which movie are you watching?</label>
                {personalList.length === 0 ? (
                  <p className='no-movies-hint'>
                    No movies in your list yet. <Link to='/'>Browse movies</Link>
                  </p>
                ) : (
                  <select
                    id='movie-for-snacks'
                    className='movie-select'
                    value={selectedMovieId}
                    onChange={(e) => setSelectedMovieId(e.target.value)}
                  >
                    <option value=''>-- General / No specific movie --</option>
                    {personalList.map((movie) => (
                      <option key={movie.id} value={movie.id}>
                        {movie.title}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className='cart-total'>
                <span>Total:</span>
                <strong>₪{totalPrice}</strong>
              </div>

              <button
                type='button'
                className='checkout-btn'
                onClick={handleCheckout}
              >
                Complete Order
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}