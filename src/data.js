export const menuItems = [
  {
    id: 1,
    name: 'Smoky BBQ Burger',
    category: 'Burger',
    rating: 4.8,
    price: 12,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    description: 'Double-stacked beef, smoked cheddar, crispy onions, and tangy BBQ sauce.',
  },
  {
    id: 2,
    name: 'Truffle Fries',
    category: 'Fries',
    rating: 4.5,
    price: 7,
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80',
    description: 'Hand-cut fries tossed with white truffle oil and parmesan.',
  },
  {
    id: 3,
    name: 'Margherita Fire Pizza',
    category: 'Pizza',
    rating: 4.7,
    price: 15,
    image:
      'https://images.unsplash.com/photo-1548365328-1734d4e2c9c6?auto=format&fit=crop&w=600&q=80',
    description: 'Stone-fired crust with heirloom tomatoes, basil, and mozzarella.',
  },
  {
    id: 4,
    name: 'Loaded Nacho Fries',
    category: 'Fries',
    rating: 4.2,
    price: 9,
    image:
      'https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy fries smothered with queso, pico, jalapeños, and crema.',
  },
  {
    id: 5,
    name: 'Classic Crispy Burger',
    category: 'Burger',
    rating: 4.3,
    price: 10,
    image:
      'https://images.unsplash.com/photo-1606756790138-261c10b6d00d?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy chicken filet, pickles, iceberg lettuce, and spicy mayo.',
  },
  {
    id: 6,
    name: 'Creamy Dream Shake',
    category: 'Drink',
    rating: 4.6,
    price: 6,
    image:
      'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=600&q=80',
    description: 'Vanilla bean milkshake topped with whipped cream and caramel drizzle.',
  },
  {
    id: 7,
    name: 'Pepperoni Lava Pizza',
    category: 'Pizza',
    rating: 4.4,
    price: 14,
    image:
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80',
    description: 'Crispy crust, spicy pepperoni cups, and bubbling cheese.',
  },
  {
    id: 8,
    name: 'Sunset Citrus Fizz',
    category: 'Drink',
    rating: 4.1,
    price: 5,
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80',
    description: 'Sparkling citrus soda with grapefruit, lime, and mint.',
  },
  {
    id: 9,
    name: 'Ultimate Loaded Burger',
    category: 'Burger',
    rating: 4.9,
    price: 16,
    image:
      'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&w=600&q=80',
    description: 'Triple-stack beef, cheddar, bacon jam, and spicy aioli.',
  },
  {
    id: 10,
    name: 'Garlic Butter Knots',
    category: 'Sides',
    rating: 4.0,
    price: 6,
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    description: 'Baked knots brushed with garlic butter and parsley.',
  },
  {
    id: 11,
    name: 'Street-Style Tacos',
    category: 'Sides',
    rating: 4.3,
    price: 11,
    image:
      'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=600&q=80',
    description: 'Soft tortillas filled with chili-lime chicken and crisp slaw.',
  },
  {
    id: 12,
    name: 'Molten Chocolate Shake',
    category: 'Drink',
    rating: 4.7,
    price: 7,
    image:
      'https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=600&q=80',
    description: 'Rich chocolate shake with brownie crumble and cocoa nibs.',
  },
]

export const categories = ['All', ...new Set(menuItems.map((item) => item.category))]

