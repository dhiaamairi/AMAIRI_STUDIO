// Local menu data - derived from clear_menu.sql
// Replaces the Supabase backend for menu items

export interface MenuItem {
    id: number;
    category: string;
    name: string;
    ingredients: string | null;
    price_seul: number | null;
    price_menu: number | null;
    is_popular: boolean;
    image_url: string;
}

export interface Review {
    id: number;
    author: string;
    rating: number;
    comment: string;
    created_at: string;
}

// Individual product image mapping
const productImages: Record<string, string> = {
    // Burgers & Croques - each with unique image
    'Burger Cheese': '/uploads/burger-cheese.png',
    'Burger Double Cheese': '/uploads/burger-double-cheese.png',
    'Burger Fish Burger': '/uploads/burger-fish.png',
    'Burger Chicken Burger': '/chicken-burger.jpg',
    'Burger Kefta Burger': '/uploads/burger-kefta.png',
    'Burger Country': '/uploads/burger-country.png',
    'Burger Ghom Ghom': '/bacon-burger.jpg',
    'Burger Cordon Burger': '/uploads/burger-cordon.png',
    'Croque Monsieur': '/uploads/croque-monsieur.jpg',
    'Hummers H1': '/uploads/hummers-h1.png',
    'Hummers H2': '/uploads/hummers-h2.png',
    'Hummers H3': '/uploads/hummers-h3.png',
    'Hummers Duo': '/uploads/hummers-duo.png',
    'Burger Maison': '/uploads/burger-maison.jpg',
    // Pizzas - each with unique image
    'Pizza Marguerita': '/margherita.jpg',
    'Pizza Oriental': '/uploads/pizza-oriental.png',
    'Pizza Reine': '/uploads/pizza-reine.png',
    'Pizza Thon': '/uploads/pizza-thon.png',
    'Pizza 4 Fromages': '/4fromages.jpg',
    'Pizza Napolitaine': '/uploads/pizza-napolitaine.png',
    'Pizza Parisienne': '/uploads/pizza-parisienne.png',
    'Pizza Viande Hachée': '/uploads/pizza-viande-hachee.png',
    'Pizza Végétarienne': '/uploads/pizza-vegetarienne.png',
    'Pizza Poulet': '/uploads/pizza-poulet.png',
    'Pizza Fruits de mer': '/uploads/pizza-fruits-de-mer.png',
    'Pizza Saumon': '/uploads/pizza-saumon.png',
    'Pizza Grec': '/pizza-grec.jpg',
    'Pizza Chicken': '/uploads/pizza-chicken.png',
    'Pizza Royal': '/uploads/pizza-royal.png',
    'Pizza Chèvre Miel': '/uploads/pizza-chevre-miel.jpg',
    'Pizza Mexicaine': '/uploads/pizza-mexicaine.png',
    'Pizza Boursin': '/uploads/pizza-boursin.png',
    'Pizza Provençale': '/uploads/pizza-provencale.png',
    'Pizza Latino': '/uploads/pizza-latino.png',
    // Tacos
    'Tacos M (Une Viande)': '/uploads/tacos-m.jpg',
    'Tacos L (Deux Viandes)': '/uploads/tacos-l.jpg',
    'Tacos XL (Trois Viandes)': '/uploads/tacos-xl.jpg',
    // Tortillas - each with unique image
    'Tortilla Kebab': '/uploads/tortilla-kebab.jpg',
    'Tortilla Steak': '/uploads/tortilla-steak.jpg',
    'Tortilla Escalope': '/uploads/tortilla-escalope.jpg',
    'Tortilla Merguez': '/uploads/tortilla-merguez.jpg',
    'Tortilla Chicken': '/uploads/tortilla-chicken.jpg',
    'Tortilla Cordon Bleu': '/uploads/tortilla-cordon.jpg',
    'Tortilla Kefta': '/uploads/tortilla-kefta.jpg',
    'Tortilla Falafel': '/uploads/tortilla-falafel.jpg',
    'Tortilla Brochettes': '/uploads/tortilla-brochettes.jpg',
    'Tortilla Nuggets': '/uploads/tortilla-nuggets.jpg',
    // Sandwichs - each with unique image
    'Sandwich Track': '/uploads/sandwich-track.jpg',
    'Sandwich Triple X': '/uploads/sandwich-triplex.jpg',
    'Sandwich Extreme': '/uploads/sandwich-extreme.jpg',
    'Sandwich Radical': '/uploads/sandwich-radical.jpg',
    'Sandwich Royal': '/uploads/sandwich-royal.jpg',
    'Sandwich Kebab Chèvre Miel': '/uploads/sandwich-chevre-miel.jpg',
    'Sandwich Escalope De Luxe': '/uploads/sandwich-escalope-luxe.jpg',
    'Sandwich Mixte': '/uploads/sandwich-mixte.jpg',
    'Sandwich Bledar': '/uploads/sandwich-bledar.jpg',
    'Sandwich Double': '/uploads/sandwich-double.jpg',
    'Sandwich Tenders': '/uploads/sandwich-tenders.jpg',
    // Paninis - each with unique image
    'Panini Viande Hachée': '/uploads/panini-viande-hachee.jpg',
    'Panini Jambon De Dinde': '/uploads/panini-jambon-dinde.jpg',
    'Panini Poulet': '/uploads/panini-poulet.jpg',
    'Panini Merguez': '/uploads/panini-merguez.jpg',
    'Panini Thon': '/uploads/panini-thon.jpg',
    'Panini 3 Fromages': '/uploads/panini-3fromages.jpg',
    'Panini Saumon': '/uploads/panini-saumon.jpg',
    'Panini Grec': '/uploads/panini-grec.jpg',
    'Panini Chicken': '/uploads/panini-chicken.jpg',
    // Couscous - each with unique image
    'Couscous Agneau': '/uploads/couscous-agneau.jpg',
    'Couscous Brochettes': '/uploads/couscous-brochettes.jpg',
    'Couscous Merguez': '/uploads/couscous-merguez.jpg',
    'Couscous Végétarien': '/uploads/couscous-vegetarien.jpg',
    'Couscous Maison': '/uploads/couscous-maison.jpg',
    'Couscous Spécial': '/uploads/couscous-special.jpg',
    'Couscous Royal': '/uploads/couscous-royal.jpg',
    // Assiettes - each with unique image
    'Assiette Grec': '/uploads/assiette-grec.jpg',
    'Assiette Steak': '/uploads/assiette-steak.jpg',
    'Assiette Brochettes': '/uploads/assiette-brochettes.jpg',
    'Assiette Chicken': '/uploads/assiette-chicken.jpg',
    'Assiette Kefta': '/uploads/assiette-kefta.jpg',
    'Assiette Mixte': '/uploads/assiette-mixte.jpg',
    'Assiette Royale': '/uploads/assiette-royale.jpg',
    'Assiette Escalope': '/uploads/assiette-escalope.jpg',
    'Assiette Poisson': '/uploads/assiette-poisson.jpg',
    'Assiette Merguez': '/uploads/assiette-merguez.jpg',
    'Assiette Falafel': '/uploads/assiette-falafel.jpg',
    'Menu 1 Assiette': '/uploads/assiette-mixte.jpg',
    // Salades - each with unique image
    'Salade Mixte': '/uploads/salade-mixte.jpg',
    'Salade Du Chef': '/uploads/salade-chef.jpg',
    'Salade Poulet': '/uploads/salade-poulet.jpg',
    'Salade Saumon': '/uploads/salade-saumon.jpg',
    // Barquettes - each with unique image
    'Barquette Petite Frites': '/uploads/petite-frites.jpg',
    'Barquette Moyenne Frites': '/uploads/moyenne-frites.jpg',
    'Barquette Grande Frites': '/uploads/grande-frites.jpg',
    'Barquette Blé Concassé': '/uploads/ble-concasse.jpg',
    'Barquette Chicken': '/uploads/barquette-chicken.jpg',
    'Barquette Wings': '/uploads/wings.jpg',
    'Barquette Nuggets': '/uploads/nuggets.jpg',
    'Barquette Grec': '/uploads/barquette-grec.jpg',
    // Menus Duo
    'Menu Duo 1': '/uploads/menu-duo1.jpg',
    'Menu Duo 2': '/uploads/menu-duo2.jpg',
    'Menu Duo 3': '/uploads/menu-duo3.jpg',
    // Desserts
    'Dessert Tiramisu': '/uploads/tiramisu.jpg',
    'Dessert Tarte au Daim': '/uploads/tarte-daim.jpg',
    // Boissons - each with unique image
    'Boisson 33CL': '/uploads/boisson-33cl.jpg',
    'Boisson 50CL': '/uploads/boisson-50cl.jpg',
    'Boisson 1.5L': '/uploads/boisson-1-5l.jpg',
    'Eau 50CL': '/uploads/eau-50cl.jpg',
    'Eau 1.5L': '/uploads/eau-1-5l.jpg',
    'Café': '/uploads/cafe.jpg',
    'Thé': '/uploads/the.jpg',
};

// Popular item names (curated selection)
const popularItemNames = [
    'Burger Maison',
    'Pizza 4 Fromages',
    'Tacos XL (Trois Viandes)',
    'Tortilla Kebab',
    'Couscous Royal',
    'Sandwich Royal',
    'Pizza Chèvre Miel',
    'Burger Ghom Ghom',
];

const menuItems: MenuItem[] = [
    // Burgers & Croques
    { id: 1, category: 'Burgers & Croques', name: 'Burger Cheese', ingredients: 'Steak, cheddar', price_seul: 4.00, price_menu: 7.00, is_popular: false, image_url: '' },
    { id: 2, category: 'Burgers & Croques', name: 'Burger Double Cheese', ingredients: '2 steaks, cheddar', price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 3, category: 'Burgers & Croques', name: 'Burger Fish Burger', ingredients: 'Poisson pané, cheddar', price_seul: 4.00, price_menu: 7.00, is_popular: false, image_url: '' },
    { id: 4, category: 'Burgers & Croques', name: 'Burger Chicken Burger', ingredients: 'Beignet de poulet, cheddar', price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 5, category: 'Burgers & Croques', name: 'Burger Kefta Burger', ingredients: 'Kefta, cheddar', price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 6, category: 'Burgers & Croques', name: 'Burger Country', ingredients: 'Steak, galette de pdt, cheddar', price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 7, category: 'Burgers & Croques', name: 'Burger Ghom Ghom', ingredients: 'Steak, oeuf, bacon, cheddar', price_seul: 6.00, price_menu: 9.00, is_popular: false, image_url: '' },
    { id: 8, category: 'Burgers & Croques', name: 'Burger Cordon Burger', ingredients: 'Cordon bleu, cheddar', price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 9, category: 'Burgers & Croques', name: 'Croque Monsieur', ingredients: null, price_seul: 4.50, price_menu: 7.50, is_popular: false, image_url: '' },
    { id: 10, category: 'Burgers & Croques', name: 'Hummers H1', ingredients: null, price_seul: 4.00, price_menu: 7.00, is_popular: false, image_url: '' },
    { id: 11, category: 'Burgers & Croques', name: 'Hummers H2', ingredients: null, price_seul: 5.50, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 12, category: 'Burgers & Croques', name: 'Hummers H3', ingredients: null, price_seul: 6.50, price_menu: 9.50, is_popular: false, image_url: '' },
    { id: 13, category: 'Burgers & Croques', name: 'Hummers Duo', ingredients: '2 steaks, escalope', price_seul: 7.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 14, category: 'Burgers & Croques', name: 'Burger Maison', ingredients: 'Steak 100g, bacon, cheddar, salade, tomate, oignon', price_seul: null, price_menu: 10.90, is_popular: false, image_url: '' },

    // Pizzas
    { id: 15, category: 'Pizzas', name: 'Pizza Marguerita', ingredients: 'Tomate, mozzarella', price_seul: 7.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 16, category: 'Pizzas', name: 'Pizza Oriental', ingredients: 'Merguez, poivrons', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 17, category: 'Pizzas', name: 'Pizza Reine', ingredients: 'Champignons, jambon de dinde', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 18, category: 'Pizzas', name: 'Pizza Thon', ingredients: 'Thon, oeuf', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 19, category: 'Pizzas', name: 'Pizza 4 Fromages', ingredients: 'Chèvre, camembert, emmental, mozzarella', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 20, category: 'Pizzas', name: 'Pizza Napolitaine', ingredients: 'Anchois, câpres', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 21, category: 'Pizzas', name: 'Pizza Parisienne', ingredients: 'Chorizo, poivrons', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 22, category: 'Pizzas', name: 'Pizza Viande Hachée', ingredients: 'Viande hachée, poivrons', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 23, category: 'Pizzas', name: 'Pizza Végétarienne', ingredients: 'Tomate fraîche, champignons, poivrons', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 24, category: 'Pizzas', name: 'Pizza Poulet', ingredients: 'Poulet, poivrons', price_seul: 8.50, price_menu: 10.00, is_popular: false, image_url: '' },
    { id: 25, category: 'Pizzas', name: 'Pizza Fruits de mer', ingredients: 'Cocktail de fruits de mer', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 26, category: 'Pizzas', name: 'Pizza Saumon', ingredients: 'Saumon', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 27, category: 'Pizzas', name: 'Pizza Grec', ingredients: 'Grec, poivrons', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 28, category: 'Pizzas', name: 'Pizza Chicken', ingredients: 'Chicken, poivrons', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 29, category: 'Pizzas', name: 'Pizza Royal', ingredients: 'Merguez, poivrons, oeuf', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 30, category: 'Pizzas', name: 'Pizza Chèvre Miel', ingredients: 'Mozzarella, chèvre, miel', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 31, category: 'Pizzas', name: 'Pizza Mexicaine', ingredients: 'Sauce barbecue, merguez, viande hachée, oeuf', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 32, category: 'Pizzas', name: 'Pizza Boursin', ingredients: 'Boursin, viande hachée, pommes de terre', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 33, category: 'Pizzas', name: 'Pizza Provençale', ingredients: 'Poivrons, champignons, jambon, pommes de terre', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 34, category: 'Pizzas', name: 'Pizza Latino', ingredients: 'Sauce algérienne, poulet, pommes de terre, chorizo', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },

    // Tacos
    { id: 35, category: 'Tacos', name: 'Tacos M (Une Viande)', ingredients: 'Frites, sauce fromagère maison', price_seul: 9.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 36, category: 'Tacos', name: 'Tacos L (Deux Viandes)', ingredients: 'Frites, sauce fromagère maison', price_seul: 10.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 37, category: 'Tacos', name: 'Tacos XL (Trois Viandes)', ingredients: 'Frites, sauce fromagère maison', price_seul: 12.00, price_menu: null, is_popular: false, image_url: '' },

    // Tortillas
    { id: 38, category: 'Tortillas', name: 'Tortilla Kebab', ingredients: 'Viande grec, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 39, category: 'Tortillas', name: 'Tortilla Steak', ingredients: '2 steaks hachés, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 40, category: 'Tortillas', name: 'Tortilla Escalope', ingredients: 'Escalope, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 41, category: 'Tortillas', name: 'Tortilla Merguez', ingredients: 'Merguez, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 42, category: 'Tortillas', name: 'Tortilla Chicken', ingredients: 'Chicken, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 43, category: 'Tortillas', name: 'Tortilla Cordon Bleu', ingredients: 'Cordon bleu, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 44, category: 'Tortillas', name: 'Tortilla Kefta', ingredients: 'Kefta, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 45, category: 'Tortillas', name: 'Tortilla Falafel', ingredients: 'Falafel, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 46, category: 'Tortillas', name: 'Tortilla Brochettes', ingredients: 'Brochettes, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 47, category: 'Tortillas', name: 'Tortilla Nuggets', ingredients: 'Nuggets, salade, tomate, oignons', price_seul: 7.00, price_menu: 8.50, is_popular: false, image_url: '' },

    // Sandwichs
    { id: 48, category: 'Sandwichs', name: 'Sandwich Track', ingredients: '2 steaks, cheddar, oeuf', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 49, category: 'Sandwichs', name: 'Sandwich Triple X', ingredients: '3 steaks, fromage', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 50, category: 'Sandwichs', name: 'Sandwich Extreme', ingredients: '3 steaks, galette de pdt, cheddar', price_seul: 10.50, price_menu: 12.00, is_popular: false, image_url: '' },
    { id: 51, category: 'Sandwichs', name: 'Sandwich Radical', ingredients: '2 steaks, cordon bleu, cheddar', price_seul: 10.50, price_menu: 12.00, is_popular: false, image_url: '' },
    { id: 52, category: 'Sandwichs', name: 'Sandwich Royal', ingredients: 'Steak, chicken, kebab, oeuf, cheddar', price_seul: 11.00, price_menu: 12.50, is_popular: false, image_url: '' },
    { id: 53, category: 'Sandwichs', name: 'Sandwich Kebab Chèvre Miel', ingredients: 'Viande grec, chèvre, miel, salade, tomate, oignons', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 54, category: 'Sandwichs', name: 'Sandwich Escalope De Luxe', ingredients: 'Escalope, oeuf, jambon de dinde, champignons, boursin', price_seul: 10.50, price_menu: 12.00, is_popular: false, image_url: '' },
    { id: 55, category: 'Sandwichs', name: 'Sandwich Mixte', ingredients: '2 viandes au choix (kebab, steak, merguez, chicken)', price_seul: 9.50, price_menu: 11.00, is_popular: false, image_url: '' },
    { id: 56, category: 'Sandwichs', name: 'Sandwich Bledar', ingredients: 'Kefta, merguez, oeuf, cheddar', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 57, category: 'Sandwichs', name: 'Sandwich Double', ingredients: 'Steak ou kebab ou chicken', price_seul: 10.00, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 58, category: 'Sandwichs', name: 'Sandwich Tenders', ingredients: '2 tenders', price_seul: 9.00, price_menu: 10.50, is_popular: false, image_url: '' },

    // Paninis
    { id: 59, category: 'Paninis', name: 'Panini Viande Hachée', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 60, category: 'Paninis', name: 'Panini Jambon De Dinde', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 61, category: 'Paninis', name: 'Panini Poulet', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 62, category: 'Paninis', name: 'Panini Merguez', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 63, category: 'Paninis', name: 'Panini Thon', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 64, category: 'Paninis', name: 'Panini 3 Fromages', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 65, category: 'Paninis', name: 'Panini Saumon', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 66, category: 'Paninis', name: 'Panini Grec', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },
    { id: 67, category: 'Paninis', name: 'Panini Chicken', ingredients: null, price_seul: 5.00, price_menu: 8.50, is_popular: false, image_url: '' },

    // Couscous
    { id: 68, category: 'Couscous', name: 'Couscous Agneau', ingredients: 'Agneau', price_seul: 13.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 69, category: 'Couscous', name: 'Couscous Brochettes', ingredients: 'Brochettes', price_seul: 11.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 70, category: 'Couscous', name: 'Couscous Merguez', ingredients: 'Merguez', price_seul: 11.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 71, category: 'Couscous', name: 'Couscous Végétarien', ingredients: null, price_seul: 9.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 72, category: 'Couscous', name: 'Couscous Maison', ingredients: 'Agneau, merguez', price_seul: 15.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 73, category: 'Couscous', name: 'Couscous Spécial', ingredients: 'Brochette, escalope, steak', price_seul: 15.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 74, category: 'Couscous', name: 'Couscous Royal', ingredients: 'Agneau, brochette, escalope, merguez', price_seul: 18.00, price_menu: null, is_popular: false, image_url: '' },

    // Assiettes
    { id: 75, category: 'Assiettes', name: 'Assiette Grec', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 76, category: 'Assiettes', name: 'Assiette Steak', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 77, category: 'Assiettes', name: 'Assiette Brochettes', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 78, category: 'Assiettes', name: 'Assiette Chicken', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 79, category: 'Assiettes', name: 'Assiette Kefta', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 80, category: 'Assiettes', name: 'Assiette Mixte', ingredients: '2 viandes au choix (steak, merguez, kebab, chicken)', price_seul: 12.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 81, category: 'Assiettes', name: 'Assiette Royale', ingredients: '3 viandes au choix (steak, merguez, kebab, chicken)', price_seul: 15.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 82, category: 'Assiettes', name: 'Assiette Escalope', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 83, category: 'Assiettes', name: 'Assiette Poisson', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 84, category: 'Assiettes', name: 'Assiette Merguez', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 85, category: 'Assiettes', name: 'Assiette Falafel', ingredients: null, price_seul: 10.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 86, category: 'Assiettes', name: 'Menu 1 Assiette', ingredients: 'Assiette au choix (sauf mixte), 1 boisson 50cl', price_seul: null, price_menu: 12.00, is_popular: false, image_url: '' },

    // Salades
    { id: 87, category: 'Salades', name: 'Salade Mixte', ingredients: 'Salade, tomate', price_seul: 4.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 88, category: 'Salades', name: 'Salade Du Chef', ingredients: 'Salade, tomate, thon, maïs, concombre, olives', price_seul: 6.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 89, category: 'Salades', name: 'Salade Poulet', ingredients: 'Salade, tomate, poulet, maïs, concombre, olives', price_seul: 6.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 90, category: 'Salades', name: 'Salade Saumon', ingredients: 'Salade, tomate, maïs, concombre, saumon', price_seul: 6.00, price_menu: null, is_popular: false, image_url: '' },

    // Barquettes
    { id: 91, category: 'Barquettes', name: 'Barquette Petite Frites', ingredients: null, price_seul: 2.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 92, category: 'Barquettes', name: 'Barquette Moyenne Frites', ingredients: null, price_seul: 3.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 93, category: 'Barquettes', name: 'Barquette Grande Frites', ingredients: null, price_seul: 4.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 94, category: 'Barquettes', name: 'Barquette Blé Concassé', ingredients: null, price_seul: 4.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 95, category: 'Barquettes', name: 'Barquette Chicken', ingredients: null, price_seul: 7.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 96, category: 'Barquettes', name: 'Barquette Wings', ingredients: null, price_seul: 7.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 97, category: 'Barquettes', name: 'Barquette Nuggets', ingredients: null, price_seul: 6.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 98, category: 'Barquettes', name: 'Barquette Grec', ingredients: null, price_seul: 7.00, price_menu: null, is_popular: false, image_url: '' },

    // Menus Duo
    { id: 99, category: 'Menus Duo', name: 'Menu Duo 1', ingredients: 'Croc, burger', price_seul: null, price_menu: 11.50, is_popular: false, image_url: '' },
    { id: 100, category: 'Menus Duo', name: 'Menu Duo 2', ingredients: 'Panini, burger, dessert', price_seul: null, price_menu: 14.50, is_popular: false, image_url: '' },
    { id: 101, category: 'Menus Duo', name: 'Menu Duo 3', ingredients: 'Tortilla, burger', price_seul: null, price_menu: 12.50, is_popular: false, image_url: '' },

    // Desserts
    { id: 102, category: 'Desserts', name: 'Dessert Tiramisu', ingredients: null, price_seul: 3.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 103, category: 'Desserts', name: 'Dessert Tarte au Daim', ingredients: null, price_seul: 3.00, price_menu: null, is_popular: false, image_url: '' },

    // Boissons
    { id: 104, category: 'Boissons', name: 'Boisson 33CL', ingredients: null, price_seul: 2.00, price_menu: null, is_popular: false, image_url: '' },
    { id: 105, category: 'Boissons', name: 'Boisson 50CL', ingredients: null, price_seul: 2.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 106, category: 'Boissons', name: 'Boisson 1.5L', ingredients: null, price_seul: 3.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 107, category: 'Boissons', name: 'Eau 50CL', ingredients: null, price_seul: 1.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 108, category: 'Boissons', name: 'Eau 1.5L', ingredients: null, price_seul: 2.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 109, category: 'Boissons', name: 'Café', ingredients: null, price_seul: 1.50, price_menu: null, is_popular: false, image_url: '' },
    { id: 110, category: 'Boissons', name: 'Thé', ingredients: null, price_seul: 1.50, price_menu: null, is_popular: false, image_url: '' },
];

// Set popular flags and images
menuItems.forEach(item => {
    item.is_popular = popularItemNames.includes(item.name);
    item.image_url = productImages[item.name] || '/burger.jpg';
});

// Hardcoded reviews
export const reviews: Review[] = [
    { id: 1, author: 'Mohamed A.', rating: 5, comment: 'Les meilleurs burgers de la ville ! Le Ghom Ghom est incroyable, je recommande fortement.', created_at: '2025-12-15T10:30:00Z' },
    { id: 2, author: 'Sarah L.', rating: 5, comment: 'Le couscous royal est exceptionnel, comme à la maison. Service rapide et personnel très sympa.', created_at: '2025-11-20T14:15:00Z' },
    { id: 3, author: 'Karim B.', rating: 4, comment: 'Très bonne pizza chèvre miel, les produits sont frais. Le tacos XL est énorme !', created_at: '2025-10-05T19:45:00Z' },
    { id: 4, author: 'Fatima Z.', rating: 5, comment: 'Ma famille adore cet endroit. Les assiettes sont généreuses et les prix raisonnables.', created_at: '2025-09-12T12:00:00Z' },
    { id: 5, author: 'Youssef M.', rating: 4, comment: 'Le sandwich Royal est un must ! Beaucoup de choix et tout est fait maison.', created_at: '2025-08-28T20:30:00Z' },
    { id: 6, author: 'Amina K.', rating: 5, comment: 'Les tortillas sont délicieuses et les frites maison parfaites. On y retourne chaque semaine !', created_at: '2025-07-15T18:00:00Z' },
];

// Helper functions
export function getAllMenuItems(): MenuItem[] {
    return menuItems;
}

export function getPopularItems(): MenuItem[] {
    return menuItems.filter(item => item.is_popular);
}

export function getItemsByCategory(category: string): MenuItem[] {
    if (category === 'Tous') return menuItems;
    return menuItems.filter(item => item.category === category);
}

export function getDisplayPrice(item: MenuItem): number {
    return item.price_seul ?? item.price_menu ?? 0;
}

export function getAllReviews(): Review[] {
    return reviews;
}
