export interface Product {
  id: string;
  name: string;
  category: 'birthday' | 'wedding' | 'cupcakes' | 'pastries' | 'custom';
  price: number;
  images: string[];
  description: string;
  ingredients: string[];
  availability: boolean;
  featured: boolean;
  servings?: string;
  preparationTime?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Princess Birthday Cake',
    category: 'birthday',
    price: 450,
    images: [
      '/src/assets/sofia.jpg',
      '/src/assets/sofia1.jpg',
      '/src/assets/sofia2.jpeg',
      '/src/assets/sofia3.png',
      '/src/assets/sofia4.jpg',
      '/src/assets/sofia5.png',
      '/src/assets/sofia6.png',
      '/src/assets/sofia-cake-01.png',
      '/src/assets/sofia-cake-02.png',
      '/src/assets/sofia-cake-04.png',
      '/src/assets/sofia-cake-07.png',
      '/src/assets/sofia-cake-10.png',
      '/src/assets/tiana1.png',
      '/src/assets/tiana2.png',
      '/src/assets/tiana3.png',
      '/src/assets/tiana4.png',
      '/src/assets/tiana5.png',
      '/src/assets/tiana6.png',
      '/src/assets/tiana7.png',
      '/src/assets/tiana8.png',
      '/src/assets/tiana9.png',
      '/src/assets/tiana10.png',
      '/src/assets/1.png',
      '/src/assets/2.png',
      '/src/assets/3.png',
      '/src/assets/4.png',
      '/src/assets/5.png',
      '/src/assets/6.png',
      '/src/assets/7.png',
      '/src/assets/8.png',
      '/src/assets/9.png',

    ],
    description: 'Beautiful princess-themed birthday cake with Sofia the First decorations, edible butterflies, and delicate pink roses. Perfect for making your little princess feel special on her big day.',
    ingredients: ['Vanilla sponge cake', 'Strawberry buttercream', 'Fondant decorations', 'Edible pearls', 'Sugar flowers'],
    availability: true,
    featured: true,
    servings: '15-20 people',
    preparationTime: '3-4 days'
  },
  {
    id: '2',
    name: 'Football Birthday Cake',
    category: 'birthday',
    price: 320,
    images: ['/src/assets/football_cake.jpg'],
    description: 'Sports-themed birthday cake perfect for football enthusiasts. Features blue buttercream finish with edible football decorations and chocolate soccer balls.',
    ingredients: ['Chocolate sponge cake', 'Blue vanilla buttercream', 'Chocolate decorations', 'Edible football toppers'],
    availability: true,
    featured: false,
    servings: '10-12 people',
    preparationTime: '2-3 days'
  },
   {
    id: '3',
    name: 'Chocolate Drip Cake',
    category: 'birthday',
    price: 380,
    images: [
      'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
      '/src/assets/birthday4.jpg',
      '/src/assets/birthday3.jpg',
      '/src/assets/c1.png',
      '/src/assets/c2.png',
      '/src/assets/c3.png',
      '/src/assets/c4.png',
      '/src/assets/c5.png',
      '/src/assets/c6.png',
      '/src/assets/c7.png',
      '/src/assets/c8.png',
      '/src/assets/c9.png',
    ],
    description: 'Decadent chocolate cake with rich ganache drip, topped with fresh berries and chocolate decorations.',
    ingredients: ['Rich chocolate sponge', 'Dark chocolate ganache', 'Fresh strawberries', 'Chocolate shards', 'Gold leaf'],
    availability: true,
    featured: true,
    servings: '12-15 people',
    preparationTime: '2-3 days'
  },
  {
    id: '4',
    name: 'Rainbow Layer Cake',
    category: 'birthday',
    price: 420,
    images: ['/src/assets/rainbow_layer_cake.jpg'],
    description: 'Vibrant six-layer rainbow cake with vanilla buttercream between each colorful layer. A showstopper for any celebration!',
    ingredients: ['Vanilla sponge (6 colored layers)', 'Vanilla buttercream', 'Food coloring', 'Rainbow sprinkles'],
    availability: true,
    featured: false,
    servings: '20-25 people',
    preparationTime: '3-4 days'
  },
  {
    id: '5',
    name: 'Rainbow Sherbet Party Cake',
    category: 'birthday',
    price: 420,
    images: ['/src/assets/birthday1.jpg'],
    description: 'A colorful tri-layered sponge cake in shades of pink, yellow, and orange, frosted in creamy white icing and showered with pastel star-shaped sprinkles. Topped with bold, starburst fondant accents, this cake radiates happiness and is perfect for birthdays, baby showers, or just because moments. Each slice brings a delightful surprise of color and fluff.',
    ingredients: ['Soft vanilla sponge cake (food-tinted pink, yellow, orange)', 'Classic vanilla buttercream', 'Edible gel coloring', 'Fondant stars and pastel sprinkles', 'Optional fruit flavor essence (strawberry, orange, lemon)'],
    availability: true,
    featured: false,
    servings: '12–18 (depending on portion size)',
    preparationTime: '2–3 days (includes baking, layering, and detailed decorating)'
  },
   {
    id: '6',
    name: 'Upside-Down Sundae Cake',
    category: 'birthday',
    price: 380,
    images: ['/src/assets/birthday2.jpg'],
    description: 'A whimsical vanilla funfetti cake layered and frosted in pink buttercream, topped with a chocolate-dipped ice cream cone and rainbow sprinkles. The soft, sprinkle-studded sponge bursts with color inside, while the bold cone-on-top illusion turns this cake into the centerpiece of any celebration. A delightful combination of cake-meets-ice cream visual magic!',
    ingredients: ['Vanilla funfetti sponge (flour, sugar, eggs, milk, vanilla, rainbow sprinkles)', 'Pink buttercream frosting', 'Waffle cone dipped in chocolate', 'Sprinkles and white icing drizzle', 'Optional: marshmallow or whipped vanilla for "melting scoop" effect'],
    availability: true,
    featured: false,
    servings: 'Serves 10–14',
    preparationTime: '2–3 days (for sponge cooling, crumb-coating, and assembling décor)'
  },
  {
    id: '7',
    name: 'Cherry Fizz Drip Cake',
    category: 'birthday',
    price: 380,
    images: ['/src/assets/birthday6.jpg'],
    description: 'A show-stopping single-tier cake frosted in classic white buttercream, dressed in glossy pink drip icing, and playfully finished with rainbow sprinkles and glossy cherries. Perched on a pink stand and presented in a luxe teal tray, this cake is perfect for celebrations that demand both fun and sophistication.',
    ingredients: ['Soft vanilla or funfetti sponge cake', 'White vanilla buttercream', 'Pink drip glaze (white chocolate + gel coloring)', 'Glacé cherries', 'Rainbow nonpareils or confetti sprinkles'],
    availability: true,
    featured: false,
    servings: 'Serves 10–14 guests',
    preparationTime: '2–3 days (includes sponge prep, crumb coating, drip work, and final detailing)'
  },
  {
    id: '8',
    name: 'Hero League Party Cake',
    category: 'birthday',
    price: 550,
    images: ['/src/assets/birthday5.jpg'],
    description: 'A dynamic two-tiered celebration cake decked out in white frosting, blue shimmer sprinkles, and gold stars, surrounded by vibrant superhero cutouts including Iron Man, Spider-Man, Batman, and Captain America. Crowned with colorful macarons and assorted candies, this cake is an action-packed centerpiece that brings comic-book flair to birthdays and themed events.',
    ingredients: ['Vanilla sponge or chocolate cake (customizable)', 'Vanilla buttercream frosting', 'Edible sprinkles and candy décor', 'Fondant toppers or printed superhero decals', 'Assorted macarons'],
    availability: true,
    featured: false,
    servings: 'Serves 25–35 guests',
    preparationTime: '3–4 days (includes baking, stacking, frosting, and custom decoration)'
  },
   {
    id: '9',
    name: 'Elegant Wedding Cake',
    category: 'wedding',
    price: 1200,
    images: ['https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg'],
    description: 'Three-tier elegant wedding cake with white fondant finish, delicate sugar flowers, and pearl details. Customizable to match your wedding theme.',
    ingredients: ['Vanilla and chocolate sponge layers', 'Swiss meringue buttercream', 'Fondant covering', 'Sugar flowers', 'Edible pearls'],
    availability: true,
    featured: false,
    servings: '80-100 people',
    preparationTime: '1-2 weeks'
  },
   {
    id: '10',
    name: 'Garden Bloom Celebration Cake',
    category: 'wedding',
    price: 950,
    images: ['/src/assets/weddingcake1.jpg',
      '/src/assets/c1.jpg',
      '/src/assets/c2.jpg',
      '/src/assets/c3.jpg',
    ],
    description: 'A towering three-tiered vanilla butter cake layered and frosted with smooth, ivory cream, lavishly adorned with fresh berries, edible blooms, and leafy greens. With strawberries, raspberries, and blueberries cascading down its sides, and florals adding elegance and charm, this garden-inspired showstopper is made for weddings, anniversaries, and life’s sweetest milestones.',
    ingredients: ['Vanilla sponge (flour, eggs, sugar, milk, butter, baking powder)', 'White vanilla buttercream', 'Fresh berries (strawberries, raspberries, blueberries)', 'Edible flowers (roses, lisianthus, or seasonal blooms)', 'Lemon or vanilla syrup (optional for sponge soak)'],
    availability: true,
    featured: true,
    servings: '40–60 (depending on slice size)',
    preparationTime: '3–4 days (includes sponge prep, layering, frosting, and floral decoration)'
  },
  {
    id: '11',
    name: 'Gourmet Cupcakes',
    category: 'cupcakes',
    price: 35,
    images: ['/src/assets/cupcakes.jpg'],
    description: 'Artisanal cupcakes with rich vanilla sponge and perfectly piped buttercream frosting, topped with golden sugar pearls.',
    ingredients: ['Vanilla sponge', 'Swiss meringue buttercream', 'Edible gold pearls', 'Premium vanilla extract'],
    availability: true,
    featured: false,
    servings: 'Individual',
    preparationTime: '1-2 days'
  },
 
  {
    id: '12',
    name: 'Red Velvet Cupcakes',
    category: 'cupcakes',
    price: 40,
    images: ['/src/assets/red_velvet_cupcakes.jpg'],
    description: 'Classic red velvet cupcakes with cream cheese frosting and a hint of cocoa. Rich, moist, and irresistible.',
    ingredients: ['Red velvet sponge', 'Cream cheese frosting', 'Cocoa powder', 'Vanilla extract', 'Red food coloring'],
    availability: true,
    featured: false,
    servings: 'Individual',
    preparationTime: '1-2 days'
  },
  {
    id: '13',
    name: 'Vanilla Swirl Chocolate Cupcakes',
    category: 'cupcakes',
    price: 15,
    images: ['/src/assets/cupcake1.jpg',
      '/src/assets/d1.jpg',
      '/src/assets/d2.jpg',
      '/src/assets/d3.jpg'

    ],
    description: 'Decadent chocolate cupcakes crowned with a generous swirl of vanilla buttercream frosting and a crunchy sprinkle topping—likely caramelized nuts or candied bacon for a savory-sweet finish. These treats balance rich cocoa with a velvety vanilla lift, ideal for events, café counters, or indulgent snack breaks.',
    ingredients: ['Cocoa-rich chocolate cupcake base', 'Vanilla buttercream (butter, icing sugar, vanilla extract)', 'Garnish: caramelized pecans, toasted nuts, or sweet-savory crumble', 'Eggs, flour, sugar, baking powder, milk, vegetable oil',],
    availability: true,
    featured: true,
    servings: 'Individual - 1 cupcake (~80–100g)',
    preparationTime: '1-2 days (includes cooling and decorative frosting)'
  },
  {
    id: '14',
    name: 'Cookies & Cream Cupcakes',
    category: 'cupcakes',
    price: 20,
    images: ['/src/assets/cupcake2.jpg'],
    description: 'Soft, moist chocolate cupcakes topped with a swirl of vanilla Oreo buttercream and crowned with a miniature cookie for that signature crunch. These indulgent treats deliver a rich cocoa flavor paired with the nostalgic delight of cookies & cream—perfect for dessert tables, gift boxes, or café counters.',
    ingredients: ['Chocolate cupcake base (cocoa powder, flour, eggs, sugar, baking soda)', 'Oreo-infused buttercream (butter, icing sugar, vanilla, crushed Oreos)', 'Mini Oreo cookies for garnish', 'Milk, vegetable oil, and a pinch of salt'],
    availability: true,
    featured: false,
    servings: '1 cupcake (~90–100g)',
    preparationTime: '1-2 days (includes baking, cooling, and piping)'
  },
  {
    id: '15',
    name: 'Cherry Sprinkle Cupcakes 🍒',
    category: 'cupcakes',
    price: 15,
    images: ['/src/assets/cupcake3.jpg'],
    description: 'Light and fluffy vanilla cupcakes swirled with pink buttercream frosting, adorned with a cocktail cherry and rainbow sprinkles. These cheerful treats deliver a nostalgic bite of sweetness—perfect for birthdays, parties, or anyone who loves a classic with flair.',
    ingredients: ['Vanilla cupcake base (eggs, sugar, flour, butter, milk, vanilla extract)', 'Pink buttercream (butter, icing sugar, food-grade coloring, vanilla)', 'Glacé cherries or cocktail cherries', 'Rainbow sprinkles'],
    availability: true,
    featured: false,
    servings: 'Individual - 1 cupcake (~85–95g)',
    preparationTime: '1-2 days (includes baking, cooling, and piping)'
  },
  {
    id: '16',
    name: 'Strawberry Pink Velvet Cupcakes',
    category: 'cupcakes',
    price: 20,
    images: ['/src/assets/cupcake4.jpg'],
    description: 'Lush pink-frosted cupcakes adorned with fresh strawberries, each elegantly drizzled in white chocolate. These soft, golden cupcakes blend buttery vanilla notes with fruity charm, delivering a dessert that’s as glamorous as it is delicious. Perfect for gifting, events, or café counters craving a pop of pink.',
    ingredients: ['Vanilla cupcake base (flour, eggs, milk, butter, sugar, vanilla)', 'Pink-tinted buttercream (butter, icing sugar, vanilla, food coloring)', 'Fresh strawberries'],
    availability: true,
    featured: false,
    servings: 'Individual - 1 cupcake (~90–100g)',
    preparationTime: '1-2 days (baking, cooling, frosting, and garnish prep)'
  },
  {
    id: '17',
    name: 'Choco Sprinkle Cupcakes',
    category: 'cupcakes',
    price: 15,
    images: ['/src/assets/cupcake5.jpg'],
    description: 'Decadent chocolate cupcakes frosted with velvety chocolate buttercream and topped with a cheerful scattering of rainbow sprinkles. These crowd-pleasers serve up nostalgic joy in every bite—perfect for birthday boxes, party tables, or everyday indulgence with a smile.',
    ingredients: ['Rich chocolate cupcake base (flour, cocoa powder, eggs, milk, oil, sugar)', 'Chocolate buttercream frosting (butter, icing sugar, cocoa powder, vanilla extract)', 'Rainbow sprinkles'],
    availability: true,
    featured: false,
    servings: 'Individual - 1 cupcake (~85–95g)',
    preparationTime: '1-2 days (for cooling and decorative topping)'
  },
  {
    id: '18',
    name: 'Confetti Dream Cupcakes',
    category: 'cupcakes',
    price: 15,
    images: ['/src/assets/cupcake6.jpg'],
    description: 'Fluffy vanilla cupcakes crowned with smooth white buttercream and a festive mix of vibrant pastel sprinkles. These treats serve fun on sight and flavor in every bite—perfect for parties, celebrations, or a sweet everyday mood lift.',
    ingredients: ['Vanilla cupcake base (flour, eggs, milk, sugar, butter, vanilla extract)', 'White buttercream frosting (butter, icing sugar, vanilla)', 'Rainbow pastel sprinkles'],
    availability: true,
    featured: false,
    servings: 'Individual - 1 cupcake (~85–95g)',
    preparationTime: '1-2 days (includes cooling and frosting decoration)'
  },
  {
    id: '19',
    name: 'Fresh Scones',
    category: 'pastries',
    price: 25,
    images: ['/src/assets/premium_photo.jpeg'],
    description: 'Freshly baked traditional scones with a golden, flaky exterior and soft, tender interior. Perfect with jam and cream for afternoon tea.',
    ingredients: ['Flour', 'Butter', 'Milk', 'Baking powder', 'Sugar', 'Eggs'],
    availability: true,
    featured: false,
    servings: 'Individual',
    preparationTime: 'Same day'
  },
  
 
  {
    id: '20',
    name: 'Classic Cinnamon Rolls',
    category: 'pastries',
    price: 180,
    images: ['/src/assets/cinnamon rolls.jpg'],
    description: 'Soft and fluffy cinnamon rolls swirled with rich cinnamon sugar filling, baked to golden perfection. Each roll is bursting with warm spices and finished with optional vanilla glaze for a comforting treat.',
    ingredients: ['Enriched dough (flour, yeast, butter, milk, sugar)', 'Cinnamon sugar filling (brown sugar, ground cinnamon, butter)', 'Optional vanilla icing or cream cheese glaze'],
    availability: true,
    featured: false,
    servings: '1 tray (9–12 rolls) or individual rolls 🍽️',
    preparationTime: '3–4 hours (including dough rising) ⏱️'
  },
  {
    id: '21',
    name: 'Classic French Butter Croissant 🥐',
    category: 'pastries',
    price: 25,
    images: ['/src/assets/croissant.jpg'],
    description: 'A golden, hand-rolled croissant made with pure French-style butter and slow-fermented dough. Each piece is a masterpiece of lamination, creating a crisp, caramelized outer shell and a soft, airy interior. Whether paired with a coffee or savored on its own, this croissant is the embodiment of traditional French baking at its finest.',
    ingredients: ['Premium all-purpose flour', 'European-style unsalted butter', 'Fresh whole milk', 'Granulated sugar', 'Sea salt', 'Active dry yeast', 'Egg (for egg wash)'],
    availability: true,
    featured: false,
    servings: '1 croissant (perfect for one person)',
    preparationTime: '2-3 days (Includes dough resting, folding, chilling, and proofing for optimal flakiness)'
  },
  {
    id: '22',
    name: 'Croissant Steak Sandwich 🥪',
    category: 'pastries',
    price: 65,
    images: ['/src/assets/sandwhich.jpg',
      '/src/assets/a (1).jpg',
      '/src/assets/a (2).jpg',
      '/src/assets/a (3).jpg',
      '/src/assets/a (4).jpg',
      '/src/assets/a (5).jpg',
      '/src/assets/a (6).jpg',
      '/src/assets/a (7).jpg',
      '/src/assets/a (8).jpg',
      '/src/assets/a (9).jpg',
      '/src/assets/a (10).jpg',
      '/src/assets/a (11).jpg',
      '/src/assets/a (12).jpg',
      '/src/assets/a (13).jpg',
      '/src/assets/a (14).jpg',
      '/src/assets/a (16).jpg',
      '/src/assets/a (17).jpg',
      '/src/assets/a (18).jpg',
      '/src/assets/a (19).jpg',
      '/src/assets/a (20).jpg',
      '/src/assets/a (21).jpg',
      '/src/assets/a (22).jpg',
      '/src/assets/a (23).jpg',
      '/src/assets/a (24).jpg',
      '/src/assets/a (25).jpg',
      '/src/assets/a (26).jpg',
      '/src/assets/a (27).jpg',
      '/src/assets/a (28).jpg',
      '/src/assets/a (29).jpg',

    ],
    description: 'A hearty croissant sandwich stacked with tender roast beef slices, crisp lettuce, juicy tomato, and aged cheese — all topped with a cherry tomato garnish. It’s a perfect balance of buttery flakiness and savory goodness, ideal for lunch or a filling snack.',
    ingredients: ['Fresh butter croissant', 'Sliced roast beef', 'Roma tomato slices', 'Leaf lettuce', 'Aged cheddar or Swiss cheese', 'Cherry tomato (garnish)', 'Optional: mayo, mustard, or aioli'],
    availability: true,
    featured: true,
    servings: '1 sandwich (serves 1 person)',
    preparationTime: '15–20 minutes (freshly assembled to order)⏱️'
  },
  {
    id: '23',
    name: 'Blood Orange Glazed Croissant 🥐',
    category: 'pastries',
    price: 45,
    images: ['/src/assets/Blood Orange Glazed Croissant.jpg',
      '/src/assets/b1.jpg',
      '/src/assets/b2.png',
      '/src/assets/b3.jpg',
    ],
    description: 'All-butter croissant dough, flaky croissant topped with a luscious blood orange glaze, dried edible petals, and candied citrus slices. This luxurious pastry blends tangy citrus notes with sweet, floral undertones for a gourmet experience that looks as good as it tastes.',
    ingredients: ['Red velvet sponge', 'Blood orange glaze (fresh juice + icing sugar)', 'Candied blood orange and orange slices', 'Edible dried rose or hibiscus petals', 'Almond or citrus sugar dust'],
    availability: true,
    featured: true,
    servings: '1 croissant (suitable for one person, or share as a side)',
    preparationTime: '1-2 days'
  },
  {
    id: '24',
    name: 'Artisan Donut Assortment',
    category: 'pastries',
    price: 150,
    images: ['/src/assets/donuts.jpg'],
    description: 'An irresistible trio of handcrafted donuts, each glazed to perfection. Featuring classic vanilla rings, rainbow sprionle-topped vanilla bars, and rich chocolate-glazed varieties, this vibrant selection caters to every sweet tooth. Soft, pillowy centers with crisp exteriors make very bite a satisfying delight',
    ingredients: ['Enriched wheat flour', 'Sugar', 'Milk or buttermilk', 'Eggs', 'Butter and oil', 'Baking powder or yeast', 'Natural vanilla or cocoa flavouring', 'Toppings: icing sugar, chocolate, food-grade sprinkles'],
    availability: true,
    featured: false,
    servings: '1 donut per person (Available as singles or assorted packs of 3 / 6 / 12)',
    preparationTime: '2-3 hours per batch (includes mixing, proofing, frying or baking, cooling, and decorating)'
  },
  {
    id: '25',
    name: 'Pistachio Baklava Delight',
    category: 'pastries',
    price: 20,
    images: ['/src/assets/baklava-pastries.jpg'],
    description: 'Middle Eastern-inspired pastry crafted with delicate layers of crisp filo dough, generously filled with finely chopped pistachios and drenched in a fragrant honey-orange blossom syrup. Finished with a sprinkle of crushed pistachios for added texture and visual appeal, this luxurious bite offers sweetness, crunch, and a hint of floral charm.',
    ingredients: ['Filo pastry sheets', 'Chopped pistachios', 'Melted butter', 'Sugar', 'Honey or glucose syrup','Orange blossom or rose water','Lemon juice','Ground cinnamon (optional)'],
    availability: true,
    featured: false,
    servings: 'Individual-1 piece (~45–60g)',
    preparationTime: '2-3 days (for layering, baking, and syrup infusion)'
  },
  {
    id: '26',
    name: 'Rainbow Assorted Macarons',
    category: 'pastries',
    price: 10,
    images: ['/src/assets/macarons.jpg'],
    description: 'A delightful medley of crisp, airy almond meringue shells with rich, velvety fillings in a spectrum of fruity and dessert-inspired flavors. Each macaron boasts a delicate chew, vibrant color, and a smooth ganache or buttercream center—elegance in every bite.',
    ingredients: ['Pink: Strawberry Crème or Raspberry Rose, Purple: Blueberry Lavender or Blackcurrant, Green: Pistachio or Matcha Vanilla, Yellow: Lemon Zest or Passionfruit', 'Almond flour', 'Egg whites', 'Icing sugar', 'Granulated sugar', 'Food-grade gel coloring', 'Flavor-infused ganache or buttercream'],
    availability: true,
    featured: false,
    servings: '1 macaron (~18–20g); typically sold in sets of 5, 10, or 12',
    preparationTime: '2-3 days'
  },
   

];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};