import { useState } from 'react';
import type { SnackItem, SnackSize, SnackCategory, CartItem } from '../types/snack';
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
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filteredItems =
    activeCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleAddToCart = (item: SnackItem, size: SnackSize) => {
    setOrderPlaced(false);
    const cartId = `${item.id}-${size}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartId === cartId);
      if (existing) {
        return prev.map((c) =>
          c.cartId === cartId ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartId,
          snackId: item.id,
          name: item.name,
          size,
          unitPrice: item.prices[size],
          quantity: 1,
          emoji: item.emoji,
        },
      ];
    });
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setCart([]);
    setOrderPlaced(true);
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
              <SnackCard
                key={item.id}
                item={item}
                onAdd={handleAddToCart}
              />
            ))}
          </div>
        </div>

        {/* חלק ימני: עגלת הקניות */}
        <aside className='cart-section'>
          <h3>Your Order ({totalItemsCount})</h3>

          {orderPlaced && (
            <div className='order-success'>
              🎉 Order confirmed! Enjoy your movie!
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
                        onClick={() => handleUpdateQuantity(item.cartId, -1)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type='button'
                        onClick={() => handleUpdateQuantity(item.cartId, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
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