export type Category = {
    id: string;
    name: string;
    emoji: string;
};

export type MenuItem = {
    id: string;
    category: string;
    subcategory: string;
    name: string;
    ingredients: string;
    price?: number;
    menuPrice?: number | null;
    isPopular?: boolean;
    isNew?: boolean;
    notes?: string;
    emoji?: string;
};

export type Supplement = {
    id: string;
    name: string;
    price: number;
    category: 'sauce' | 'extra';
    description?: string;
    emoji?: string;
};

export type Drink = {
    id: string;
    name: string;
    price: number | null;
    emoji?: string;
};

export const categories: Category[] = [
    { id: 'tacos', name: 'Tacos', emoji: '🌮' },
    { id: 'burgers', name: 'Burgers', emoji: '🍔' },
    { id: 'assiettes', name: 'Assiettes', emoji: '🍽️' },
    { id: 'menus_duo', name: 'Menus Duo', emoji: '👫' },
    { id: 'tortillas', name: 'Tortillas', emoji: '🌯' },
    { id: 'paninis', name: 'Paninis', emoji: '🥖' },
    { id: 'couscous', name: 'Couscous', emoji: '🍲' },
    { id: 'salades', name: 'Salades', emoji: '🥗' },
    { id: 'sandwichs', name: 'Sandwichs', emoji: '🥪' },
    { id: 'pizzas', name: 'Pizzas', emoji: '🍕' },
    { id: 'barquettes', name: 'Barquettes', emoji: '🍟' },
    { id: 'desserts', name: 'Desserts', emoji: '🍰' },
];

export const menuItems: MenuItem[] = [
    // --- TACOS ---
    { id: 'tacos_m', category: 'tacos', subcategory: 'Tacos', name: 'Tacos M', ingredients: '1 Viande au choix, frites, sauce fromagère', price: 9.00, menuPrice: 11.50, isPopular: true, emoji: '🌮' },
    { id: 'tacos_l', category: 'tacos', subcategory: 'Tacos', name: 'Tacos L', ingredients: '2 Viandes au choix, frites, sauce fromagère', price: 10.50, menuPrice: 13.00, emoji: '🌯' },
    { id: 'tacos_xl', category: 'tacos', subcategory: 'Tacos', name: 'Tacos XL', ingredients: '3 Viandes au choix, frites, sauce fromagère', price: 12.00, menuPrice: 14.50, emoji: '🌯🔥' },

    // --- BURGERS ---
    { id: 'burg_cheese', category: 'burgers', subcategory: 'Classiques', name: 'Cheese Burger', ingredients: 'Steak, cheddar, salade, tomate, oignons, sauce burger', price: 4.00, menuPrice: 7.00, emoji: '🍔' },
    { id: 'burg_double_cheese', category: 'burgers', subcategory: 'Classiques', name: 'Double Cheese', ingredients: 'Double steak, double cheddar, salade, tomate, oignons, sauce burger', price: 5.50, menuPrice: 8.50, emoji: '🍔🍔' },

    { id: 'burg_fish', category: 'burgers', subcategory: 'Classiques', name: 'Fish Burger', ingredients: 'Poisson pané, cheddar, salade, sauce', price: 4.00, menuPrice: 7.00, emoji: '🐟' },
    { id: 'burg_chicken', category: 'burgers', subcategory: 'Classiques', name: 'Chicken Burger', ingredients: 'Poulet, cheddar, salade, sauce', price: 5.50, menuPrice: 8.50, emoji: '🐔' },
    { id: 'burg_kofta', category: 'burgers', subcategory: 'Classiques', name: 'Kofta Burger', ingredients: 'Kofta, cheddar, salade, sauce', price: 5.50, menuPrice: 8.50, emoji: '🥙' },

    { id: 'burg_country', category: 'burgers', subcategory: 'Spéciaux', name: 'Country Burger', ingredients: 'Steak, salade, tomate', price: 5.50, menuPrice: 8.50, emoji: '🤠' },
    { id: 'burg_chevre_miel', category: 'burgers', subcategory: 'Spéciaux', name: 'Chèvre Miel', ingredients: 'Steak, chèvre, miel, salade, tomate', price: 6.00, menuPrice: 9.00, emoji: '🍯' },
    { id: 'burg_cordon', category: 'burgers', subcategory: 'Spéciaux', name: 'Cordon Burger', ingredients: 'Cordon bleu, cheddar, salade, sauce', price: 5.50, menuPrice: 8.50, emoji: '🐓' },

    { id: 'burg_giant', category: 'burgers', subcategory: 'Gourmands', name: 'G-Giant', ingredients: 'Double steak, sauce giant, salade, tomate, oignons', price: 6.50, menuPrice: 8.50, isPopular: true, emoji: '👑' },
    { id: 'burg_whopper', category: 'burgers', subcategory: 'Gourmands', name: 'Whopper', ingredients: 'Steak grillé, salade, tomate, oignons', price: 6.50, menuPrice: 8.50, emoji: '🍔🔥' },

    { id: 'burg_hummer1', category: 'burgers', subcategory: 'Gourmands', name: 'Hummer 1', ingredients: 'Steak, œuf, bacon, cheddar, salade', price: 4.00, menuPrice: 7.00, emoji: '🌋' },
    { id: 'burg_hummer2', category: 'burgers', subcategory: 'Gourmands', name: 'Hummer 2', ingredients: 'Double Steak, œuf, bacon, cheddar, salade', price: 5.50, menuPrice: 8.50, emoji: '🌋🌋' },
    { id: 'burg_hummer3', category: 'burgers', subcategory: 'Gourmands', name: 'Hummer 3', ingredients: 'Triple Steak, œuf, bacon, cheddar, salade', price: 6.50, menuPrice: 9.50, emoji: '🌋🏆' },

    { id: 'burg_duohummer', category: 'burgers', subcategory: 'Gourmands', name: 'Duo Hummer', ingredients: 'Le duo suprême de burgers', price: 7.50, menuPrice: 10.50, emoji: '🏆' },

    // --- ASSIETTES ---
    { id: 'ass_kebab', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Kebab', ingredients: 'Viande Kebab, blé ou frites, salade, tomate', price: 10.00, menuPrice: 12.00, emoji: '🥙' },
    { id: 'ass_brochettes', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Brochettes', ingredients: 'Brochettes, blé ou frites, salade, tomate', price: 10.00, menuPrice: 12.00, emoji: '🍢' },
    { id: 'ass_poulet', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Poulet', ingredients: 'Poulet grillé, blé ou frites, salade, tomate', price: 10.00, menuPrice: 12.00, emoji: '🍗' },
    { id: 'ass_steak', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Steak', ingredients: 'Steak, blé ou frites, salade, tomate', price: 10.00, menuPrice: 12.00, emoji: '🥩' },

    { id: 'ass_merguez', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Merguez', ingredients: 'Merguez, blé ou frites, salade', price: 10.00, menuPrice: 12.00, emoji: '🌭' },
    { id: 'ass_kefta', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Kefta', ingredients: 'Kefta, blé ou frites, salade', price: 10.00, menuPrice: 12.00, emoji: '🥘' },
    { id: 'ass_cordon', category: 'assiettes', subcategory: 'Grillades', name: 'Assiette Cordon Bleu', ingredients: 'Cordon Bleu, blé ou frites, salade', price: 10.00, menuPrice: 12.00, emoji: '🐓' },

    { id: 'assiette_mixte', category: 'assiettes', subcategory: 'Gourmandes', name: 'Assiette Mixte', ingredients: '3 Viandes (Kebab, poulet, merguez), blé ou frites, salade', price: 14.00, menuPrice: 16.00, isPopular: true, emoji: '🥩' },
    { id: 'assiette_royale', category: 'assiettes', subcategory: 'Gourmandes', name: 'Assiette Royale', ingredients: '4 Viandes, œuf, blé, frites, grande salade', price: 16.00, menuPrice: 18.00, emoji: '👑' },

    // --- MENUS DUO ---
    { id: 'duo_1', category: 'menus_duo', subcategory: 'À partager', name: 'Menu Duo 1', ingredients: '2 Sandwichs ou Burgers + 2 Frites + 2 Boissons', price: 21.50, menuPrice: null, emoji: '🍟🍔' },
    { id: 'duo_2', category: 'menus_duo', subcategory: 'À partager', name: 'Menu Duo 2', ingredients: '2 Tacos M ou 2 Assiettes simples + Boissons', price: 25.00, menuPrice: null, emoji: '🌮🌯' },
    { id: 'duo_3', category: 'menus_duo', subcategory: 'À partager', name: 'Menu Duo 3', ingredients: 'Assiette Mixte + Pizza au choix + 2 Boissons', price: 32.50, menuPrice: null, emoji: '🍕🥙' },

    // --- TORTILLAS ---
    { id: 'tort_steak', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Steak', ingredients: 'Steak, frites, salade, tomate, oignons, sauce', price: 6.00, menuPrice: 8.50, emoji: '🥩' },
    { id: 'tort_kebab', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Kebab', ingredients: 'Kebab, frites, salade, tomate, oignons, sauce', price: 6.00, menuPrice: 8.50, emoji: '🥙' },
    { id: 'tort_fromage', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Fromage', ingredients: 'Fromage, frites, salade, tomate, oignons, sauce', price: 6.00, menuPrice: 8.50, emoji: '🧀' },

    { id: 'tort_merguez', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Merguez', ingredients: 'Merguez, frites, salade, sauce', price: 7.00, menuPrice: 9.50, emoji: '🌭' },
    { id: 'tort_chicken', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Chicken', ingredients: 'Poulet, frites, salade, sauce', price: 7.00, menuPrice: 9.50, emoji: '🐔' },
    { id: 'tort_cordon', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Cordon Bleu', ingredients: 'Cordon Bleu, frites, salade, sauce', price: 7.00, menuPrice: 9.50, emoji: '🐓' },

    { id: 'tort_kefta', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Kefta', ingredients: 'Kefta, frites, salade', price: 7.00, menuPrice: 9.50, emoji: '🥘' },
    { id: 'tort_falafel', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Falafel', ingredients: 'Falafel, frites, salade', price: 7.00, menuPrice: 9.50, emoji: '🧆' },
    { id: 'tort_brochettes', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Brochettes', ingredients: 'Brochettes, frites, salade', price: 7.00, menuPrice: 9.50, emoji: '🍢' },
    { id: 'tort_nuggets', category: 'tortillas', subcategory: 'Tortillas', name: 'Tortilla Nuggets', ingredients: 'Nuggets, frites, salade', price: 7.00, menuPrice: 9.50, emoji: '🍗' },

    { id: 'tort_burger', category: 'tortillas', subcategory: 'Tortillas', name: 'Burger Maison Tortilla', ingredients: 'Steak façon boucher, cheddar, frites', price: 10.00, menuPrice: 12.50, emoji: '🍔' },

    // --- PANINIS ---
    { id: 'pan_viande', category: 'paninis', subcategory: 'Paninis Classiques', name: 'Panini Viande Hachée', ingredients: 'Viande hachée, mozzarella, sauce au choix', price: 6.00, menuPrice: 8.50, emoji: '🥩' },
    { id: 'pan_jambon', category: 'paninis', subcategory: 'Paninis Classiques', name: 'Panini Jambon de dinde', ingredients: 'Jambon de dinde, mozzarella, sauce au choix', price: 6.00, menuPrice: 8.50, emoji: '🥓' },

    { id: 'pan_poulet', category: 'paninis', subcategory: 'Paninis Classiques', name: 'Panini Poulet', ingredients: 'Poulet, mozzarella, olives, sauce', price: 6.00, menuPrice: 8.50, emoji: '🐔' },
    { id: 'pan_merguez', category: 'paninis', subcategory: 'Paninis Classiques', name: 'Panini Merguez', ingredients: 'Merguez, mozzarella, olives, sauce', price: 6.00, menuPrice: 8.50, emoji: '🌭' },
    { id: 'pan_thon', category: 'paninis', subcategory: 'Paninis Classiques', name: 'Panini Thon', ingredients: 'Thon, mozzarella, olives, sauce', price: 6.00, menuPrice: 8.50, emoji: '🐟' },

    { id: 'pan_3fromages', category: 'paninis', subcategory: 'Paninis Primes', name: 'Panini 3 Fromages', ingredients: 'Sélection premium, 3 Fromages, mozzarella fondue', price: 6.00, menuPrice: 8.50, emoji: '🧀' },
    { id: 'pan_saumon', category: 'paninis', subcategory: 'Paninis Primes', name: 'Panini Saumon', ingredients: 'Saumon, mozzarella fondue', price: 6.00, menuPrice: 8.50, emoji: '🍣' },
    { id: 'pan_vege', category: 'paninis', subcategory: 'Paninis Primes', name: 'Panini Végé', ingredients: 'Légumes grillés, mozzarella fondue', price: 6.00, menuPrice: 8.50, emoji: '🥗' },
    { id: 'pan_chevre', category: 'paninis', subcategory: 'Paninis Primes', name: 'Panini Chèvre', ingredients: 'Fromage de chèvre, mozzarella fondue', price: 6.00, menuPrice: 8.50, emoji: '🐐' },

    // --- COUSCOUS ---
    { id: 'cous_vege', category: 'couscous', subcategory: 'Traditionnels', name: 'Couscous Végétarien', ingredients: 'Semoule fine, légumes de saison mijotés, pois chiches', price: 9.00, menuPrice: null, emoji: '🥕' },
    { id: 'cous_brochettes', category: 'couscous', subcategory: 'Traditionnels', name: 'Couscous Brochettes', ingredients: 'Semoule, légumes, brochettes de poulet', price: 11.00, menuPrice: null, emoji: '🍢' },
    { id: 'cous_merguez', category: 'couscous', subcategory: 'Traditionnels', name: 'Couscous Merguez', ingredients: 'Semoule, légumes, merguez', price: 11.00, menuPrice: null, emoji: '🔥' },
    { id: 'cous_agneau', category: 'couscous', subcategory: 'Classiques', name: 'Couscous Agneau', ingredients: 'Semoule, légumes, viande d\'agneau tendre', price: 13.00, menuPrice: null, emoji: '🥩' },
    { id: 'cous_maison', category: 'couscous', subcategory: 'Gourmands', name: 'Couscous Maison', ingredients: 'Semoule, légumes, assortiment de viandes maison', price: 14.00, menuPrice: null, emoji: '🏡' },
    { id: 'cous_special', category: 'couscous', subcategory: 'Gourmands', name: 'Couscous Spécial', ingredients: 'Merguez, Poulet, Agneau, Brochette', price: 15.00, menuPrice: null, emoji: '✨' },
    { id: 'cous_royal', category: 'couscous', subcategory: 'Gourmands', name: 'Couscous Royal', ingredients: 'Toutes les viandes, légumes généreux, bouillon maison', price: 18.00, menuPrice: null, isPopular: true, emoji: '👑' },

    // --- SALADES ---
    { id: 'sal_mixte', category: 'salades', subcategory: 'Fraîcheur', name: 'Salade Mixte', ingredients: 'Salade de saison, tomates, maïs, olives', price: 5.00, menuPrice: null, emoji: '🍅' },
    { id: 'sal_chef', category: 'salades', subcategory: 'Gourmandes', name: 'Salade Au Chef', ingredients: 'Salade, poulet, œuf, emmental, croûtons', price: 8.00, menuPrice: null, emoji: '🥚' },
    { id: 'sal_poulet', category: 'salades', subcategory: 'Gourmandes', name: 'Salade Poulet', ingredients: 'Salade, avocat, poulet grillé', price: 8.00, menuPrice: null, emoji: '🍗' },
    { id: 'sal_saumon', category: 'salades', subcategory: 'Gourmandes', name: 'Salade Saumon', ingredients: 'Salade, avocat, saumon fumé', price: 8.00, menuPrice: null, emoji: '🍣' },

    // --- SANDWICHS ---
    { id: 'sand_kebab', category: 'sandwichs', subcategory: 'Sandwichs Classiques', name: 'Sandwich Kebab', ingredients: 'Pain artisanal, viande Kebab, salade, tomate, oignons', price: 7.00, menuPrice: 8.50, emoji: '🥙' },
    { id: 'sand_steak', category: 'sandwichs', subcategory: 'Sandwichs Classiques', name: 'Sandwich Steak', ingredients: 'Pain artisanal, Steak, salade, tomate, oignons', price: 7.00, menuPrice: 8.50, emoji: '🥩' },
    { id: 'sand_poulet', category: 'sandwichs', subcategory: 'Sandwichs Classiques', name: 'Sandwich Poulet', ingredients: 'Pain artisanal, Poulet, salade, tomate, oignons', price: 7.00, menuPrice: 8.50, emoji: '🐔' },

    { id: 'sand_merguez', category: 'sandwichs', subcategory: 'Sandwichs Classiques', name: 'Sandwich Merguez', ingredients: 'Pain, viande épicée, salade, tomate', price: 7.00, menuPrice: 9.50, emoji: '🌭' },
    { id: 'sand_kefta', category: 'sandwichs', subcategory: 'Sandwichs Classiques', name: 'Sandwich Kefta', ingredients: 'Pain, Kefta, salade, tomate', price: 7.00, menuPrice: 9.50, emoji: '🥘' },

    { id: 'sand_escalope_boursin', category: 'sandwichs', subcategory: 'Sandwichs Gourmands', name: 'Escalope Boursin', ingredients: 'Escalope de poulet, fromage Boursin, crudités', price: 8.00, menuPrice: 10.50, isPopular: true, emoji: '🧀' },
    { id: 'sand_escalope_chevre', category: 'sandwichs', subcategory: 'Sandwichs Gourmands', name: 'Escalope Chèvre', ingredients: 'Escalope de poulet, fromage Chèvre, crudités', price: 8.00, menuPrice: 10.50, emoji: '🐐' },

    // --- PIZZAS ---
    { id: 'piz_marg', category: 'pizzas', subcategory: 'Classiques', name: 'Pizza Margherita', ingredients: 'Sauce tomate, mozzarella, origan', price: 7.50, menuPrice: null, emoji: '🧀' },
    { id: 'piz_4fromages', category: 'pizzas', subcategory: 'Classiques', name: 'Pizza 4 Fromages', ingredients: 'Sauce tomate, mozzarella, chèvre, gorgonzola, parmesan', price: 9.50, menuPrice: 11.00, emoji: '🧀🧀' },
    { id: 'piz_orientale', category: 'pizzas', subcategory: 'Classiques', name: 'Pizza Orientale', ingredients: 'Sauce tomate, merguez, poivrons, œuf, olives', price: 8.50, menuPrice: 10.00, emoji: '🌶️' },
    { id: 'piz_boursin', category: 'pizzas', subcategory: 'Classiques', name: 'Pizza Boursin', ingredients: 'Sauce tomate, boursin, viande, œuf, olives', price: 10.00, menuPrice: 11.50, emoji: '🍕' },

    { id: 'piz_viande', category: 'pizzas', subcategory: 'Viandes', name: 'Pizza Viande Hachée', ingredients: 'Base tomate, mozzarella, viande hachée', price: 13.00, menuPrice: null, emoji: '🥩' },
    { id: 'piz_poulet', category: 'pizzas', subcategory: 'Viandes', name: 'Pizza Poulet', ingredients: 'Base crème, mozzarella, poulet', price: 13.00, menuPrice: null, emoji: '🐔' },
    { id: 'piz_lardons', category: 'pizzas', subcategory: 'Viandes', name: 'Pizza Lardons', ingredients: 'Base crème, mozzarella, lardons', price: 13.00, menuPrice: null, emoji: '🥓' },

    { id: 'piz_chef', category: 'pizzas', subcategory: 'Gourmandes', name: 'Spéciale Chef', ingredients: 'Bœuf, poulet, merguez, poivrons, champignons, œuf', price: 15.00, menuPrice: null, isPopular: true, emoji: '👑' },
    { id: 'piz_royale', category: 'pizzas', subcategory: 'Gourmandes', name: 'Pizza Royale', ingredients: 'Champignons, jambon, mozzarella, œuf, origan', price: 15.00, menuPrice: null, emoji: '🌟' },

    // --- BARQUETTES ---
    { id: 'barq_frites', category: 'barquettes', subcategory: 'Accompagnements', name: 'Frites', ingredients: 'Portion généreuse de frites croustillantes', price: 4.00, menuPrice: null, emoji: '🍟' },
    { id: 'barq_cheddar', category: 'barquettes', subcategory: 'Accompagnements', name: 'Frites Cheddar Bacon', ingredients: 'Frites, véritable sauce cheddar, bacon grillé', price: 5.50, menuPrice: null, emoji: '🧀' },
    { id: 'barq_mozza', category: 'barquettes', subcategory: 'Tapas', name: 'Mozzarella Sticks (x6)', ingredients: 'Bâtonnets de mozzarella panés', price: 6.50, menuPrice: null, emoji: '🧀' },
    { id: 'barq_nuggets', category: 'barquettes', subcategory: 'Tapas', name: 'Nuggets (x6)', ingredients: 'Nuggets de poulet croustillant', price: 6.50, menuPrice: null, emoji: '🍗' },
    { id: 'barq_wings', category: 'barquettes', subcategory: 'Tapas', name: 'Wings (x6)', ingredients: 'Ailes de poulet épicées', price: 6.50, menuPrice: null, emoji: '🔥' },

    // --- DESSERTS ---
    { id: 'des_tiramisu', category: 'desserts', subcategory: 'Desserts', name: 'Tiramisu Maison', ingredients: 'Préparé sur place tous les matins', price: 3.00, menuPrice: null, emoji: '🍮' },
    { id: 'des_daim', category: 'desserts', subcategory: 'Desserts', name: 'Tarte au Daim', ingredients: 'Pâtisserie gourmande au Daim', price: 3.00, menuPrice: null, emoji: '🍫' },

    { id: 'des_tarte_choco', category: 'desserts', subcategory: 'Desserts', name: 'Tarte au Chocolat', ingredients: 'Tartelette au chocolat fondante', price: 3.00, menuPrice: null, emoji: '🥧' },
    { id: 'des_eclair', category: 'desserts', subcategory: 'Desserts', name: 'Éclair au Chocolat', ingredients: 'Pâtisserie classique', price: 3.00, menuPrice: null, emoji: '🥮' },
];

export const supplements: Supplement[] = [
    // Sauces
    { id: 'sauce_biggy', name: 'Biggy', price: 0, category: 'sauce', emoji: '🟠' },
    { id: 'sauce_algerienne', name: 'Algérienne', price: 0, category: 'sauce', emoji: '🔴' },
    { id: 'sauce_samourai', name: 'Samouraï', price: 0, category: 'sauce', emoji: '🌶️' },
    { id: 'sauce_blanche', name: 'Blanche', price: 0, category: 'sauce', emoji: '⚪' },
    { id: 'sauce_harissa', name: 'Harissa', price: 0, category: 'sauce', emoji: '🔥' },
    { id: 'sauce_ketchup', name: 'Ketchup', price: 0, category: 'sauce', emoji: '🍅' },
    { id: 'sauce_mayo', name: 'Mayonnaise', price: 0, category: 'sauce', emoji: '🥚' },

    // Extras
    { id: 'sup_cheese', name: 'Cheddar', price: 0.50, category: 'extra', description: 'Tranche de cheddar fondu', emoji: '🧀' },
    { id: 'sup_bacon', name: 'Bacon', price: 1.00, category: 'extra', description: 'Bacon grillé', emoji: '🥓' },
    { id: 'sup_oeuf', name: 'Œuf', price: 1.00, category: 'extra', description: 'Sur le plat', emoji: '🍳' },
    { id: 'sup_viande', name: 'Viande au choix', price: 1.50, category: 'extra', description: 'Dose de viande supplémentaire', emoji: '🥩' },
];

export const drinks: Drink[] = [
    { id: 'coca_33', name: 'Coca-Cola 33cl', price: 2.00, emoji: '🥤' },
    { id: 'coca_zero_33', name: 'Coca-Cola Zéro 33cl', price: 2.00, emoji: '🖤' },
    { id: 'ice_tea_33', name: 'Ice Tea Pêche 33cl', price: 2.00, emoji: '🧊' },
    { id: 'oasis_33', name: 'Oasis Tropical 33cl', price: 2.00, emoji: '🏝️' },
    { id: 'fanta_33', name: 'Fanta Orange 33cl', price: 2.00, emoji: '🍊' },
    { id: 'sprite_33', name: 'Sprite 33cl', price: 2.00, emoji: '🍋' },
    { id: 'eau_50', name: 'Eau Cristaline 50cl', price: 1.00, emoji: '💧' },
    { id: 'san_pellegrino', name: 'San Pellegrino 50cl', price: 1.50, emoji: '🫧' },
    { id: 'coca_15', name: 'Coca-Cola 1.5L', price: 3.00, emoji: '🍾' },
    { id: 'oasis_15', name: 'Oasis 1.5L', price: 3.00, emoji: '🍹' },
];

export function getCategoryInfo(categoryId: string) {
    return categories.find(c => c.id === categoryId);
}

export function getItemsByCategory(categoryId: string) {
    return menuItems.filter(i => i.category === categoryId);
}

export function getSupplementsByCategory(categoryId: string) {
    if (['menus_duo', 'salades', 'couscous', 'barquettes', 'desserts', 'pizzas'].includes(categoryId)) return [];
    return supplements;
}
