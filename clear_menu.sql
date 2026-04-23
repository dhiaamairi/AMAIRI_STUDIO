-- Create or recreate the table structure to ensure it is clean
CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    ingredients TEXT,
    price_seul DECIMAL(5,2),
    price_menu DECIMAL(5,2)
);

-- Clear existing data if you are rerunning this (optional)
TRUNCATE TABLE menu_items;

-- Insert the verified, deduplicated list of all items
INSERT INTO menu_items (category, name, ingredients, price_seul, price_menu) VALUES
-- Burgers & Croques
('Burgers & Croques', 'Burger Cheese', 'Steak, cheddar', 4.00, 7.00), --
('Burgers & Croques', 'Burger Double Cheese', '2 steaks, cheddar', 5.50, 8.50), --
('Burgers & Croques', 'Burger Fish Burger', 'Poisson pané, cheddar', 4.00, 7.00), --
('Burgers & Croques', 'Burger Chicken Burger', 'Beignet de poulet, cheddar', 5.50, 8.50), --
('Burgers & Croques', 'Burger Kefta Burger', 'Kefta, cheddar', 5.50, 8.50), --
('Burgers & Croques', 'Burger Country', 'Steak, galette de pdt, cheddar', 5.50, 8.50), --
('Burgers & Croques', 'Burger Ghom Ghom', 'Steak, oeuf, bacon, cheddar', 6.00, 9.00), --
('Burgers & Croques', 'Burger Cordon Burger', 'Cordon bleu, cheddar', 5.50, 8.50), --
('Burgers & Croques', 'Croque Monsieur', NULL, 4.50, 7.50), --
('Burgers & Croques', 'Hummers H1', NULL, 6.00, 7.00), --
('Burgers & Croques', 'Hummers H2', NULL, 5.50, 8.50), --
('Burgers & Croques', 'Hummers H3', NULL, 6.50, 9.50), --
('Burgers & Croques', 'Hummers Duo', '2 steaks, escalope', 7.50, 10.00), --
('Burgers & Croques', 'Burger Maison', 'Steak 100g, bacon, cheddar, salade, tomate, oignon', NULL, 10.90), --

-- Pizzas
('Pizzas', 'Pizza Marguerita', 'Tomate, mozzarella', 7.50, NULL), --
('Pizzas', 'Pizza Oriental', 'Merguez, poivrons', 7.50, NULL), --
('Pizzas', 'Pizza Reine', 'Champignons, jambon de dinde', 7.50, NULL), --
('Pizzas', 'Pizza Thon', 'Thon, oeuf', 7.50, NULL), --
('Pizzas', 'Pizza 4 Fromages', 'Chèvre, camembert, emmental, mozzarella', 8.50, 10.00), --
('Pizzas', 'Pizza Napolitaine', 'Anchois, câpres', 8.50, 10.00), --
('Pizzas', 'Pizza Parisienne', 'Chorizo, poivrons', 8.50, 10.00), --
('Pizzas', 'Pizza Viande Hachée', 'Viande hachée, poivrons', 8.50, 10.00), --
('Pizzas', 'Pizza Végétarienne', 'Tomate fraîche, champignons, poivrons', 8.50, 10.00), --
('Pizzas', 'Pizza Poulet', 'Poulet, poivrons', 8.50, 10.00), --
('Pizzas', 'Pizza Fruits de mer', 'Cocktail de fruits de mer', 9.50, 11.00), --
('Pizzas', 'Pizza Saumon', 'Saumon', 9.50, 11.00), --
('Pizzas', 'Pizza Grec', 'Grec, poivrons', 9.50, 11.00), --
('Pizzas', 'Pizza Chicken', 'Chicken, poivrons', 9.50, 11.00), --
('Pizzas', 'Pizza Royal', 'Merguez, poivrons, oeuf', 9.50, 11.00), --
('Pizzas', 'Pizza Chèvre Miel', 'Mozzarella, chèvre, miel', 10.00, 11.50), --
('Pizzas', 'Pizza Mexicaine', 'Sauce barbecue, merguez, viande hachée, oeuf', 10.00, 11.50), --
('Pizzas', 'Pizza Boursin', 'Boursin, viande hachée, pommes de terre', 10.00, 11.50), --
('Pizzas', 'Pizza Provençale', 'Poivrons, champignons, jambon, pommes de terre', 10.00, 11.50), --
('Pizzas', 'Pizza Latino', 'Sauce algérienne, poulet, pommes de terre, chorizo', 10.00, 11.50), --

-- Tacos
('Tacos', 'Tacos M (Une Viande)', 'Frites, sauce fromagère maison', 7.00, NULL), --
('Tacos', 'Tacos L (Deux Viandes)', 'Frites, sauce fromagère maison', 10.50, NULL), --
('Tacos', 'Tacos XL (Trois Viandes)', 'Frites, sauce fromagère maison', 12.00, NULL), --

-- Tortillas
('Tortillas', 'Tortilla Kebab', 'Viande grec, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Steak', '2 steaks hachés, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Escalope', 'Escalope, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Merguez', 'Merguez, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Chicken', 'Chicken, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Cordon Bleu', 'Cordon bleu, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Kefta', 'Kefta, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Falafel', 'Falafel, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Brochettes', 'Brochettes, salade, tomate, oignons', 7.00, 8.50), --
('Tortillas', 'Tortilla Nuggets', 'Nuggets, salade, tomate, oignons', 7.00, 8.50), --

-- Sandwichs
('Sandwichs', 'Sandwich Track', '2 steaks, cheddar, oeuf', 9.50, 11.00), --
('Sandwichs', 'Sandwich Triple X', '3 steaks, fromage', 9.50, 11.00), --
('Sandwichs', 'Sandwich Extreme', '3 steaks, galette de pdt, cheddar', 10.50, 12.00), --
('Sandwichs', 'Sandwich Radical', '2 steaks, cordon bleu, cheddar', 10.50, 12.00), --
('Sandwichs', 'Sandwich Royal', 'Steak, chicken, kebab, oeuf, cheddar', 11.00, 12.50), --
('Sandwichs', 'Sandwich Kebab Chèvre Miel', 'Viande grec, chèvre, miel, salade, tomate, oignons', 9.50, 11.00), --
('Sandwichs', 'Sandwich Escalope De Luxe', 'Escalope, oeuf, jambon de dinde, champignons, cheddar', 10.50, 12.00), --
('Sandwichs', 'Sandwich Mixte', '2 viandes au choix (kebab, steak, merguez, chicken)', 9.50, 11.00), --
('Sandwichs', 'Sandwich Bledar', 'Kefta, merguez, oeuf, cheddar', 10.00, 11.50), --
('Sandwichs', 'Sandwich Double', 'Steak ou kebab ou chicken', 10.00, 11.50), --
('Sandwichs', 'Sandwich Tenders', '2 tenders', 9.00, 10.50), --

-- Paninis
('Paninis', 'Panini Viande Hachée', NULL, 5.00, 8.50), --
('Paninis', 'Panini Jambon De Dinde', NULL, 5.00, 8.50), --
('Paninis', 'Panini Poulet', NULL, 5.00, 8.50), --
('Paninis', 'Panini Merguez', NULL, 5.00, 8.50), --
('Paninis', 'Panini Thon', NULL, 5.00, 8.50), --
('Paninis', 'Panini 3 Fromages', NULL, 5.00, 8.50), --
('Paninis', 'Panini Saumon', NULL, 5.00, 8.50), --
('Paninis', 'Panini Grec', NULL, 5.00, 8.50), --
('Paninis', 'Panini Chicken', NULL, 5.00, 8.50), --

-- Couscous
('Couscous', 'Couscous Agneau', 'Agneau', 13.00, NULL), --
('Couscous', 'Couscous Brochettes', 'Brochettes', 11.00, NULL), --
('Couscous', 'Couscous Merguez', 'Merguez', 11.00, NULL), --
('Couscous', 'Couscous Végétarien', NULL, 9.00, NULL), --
('Couscous', 'Couscous Maison', 'Agneau, merguez', 15.00, NULL), --
('Couscous', 'Couscous Spécial', 'Brochette, escalope, steak', 15.00, NULL), --
('Couscous', 'Couscous Royal', 'Agneau, brochette, escalope, merguez', 18.00, NULL), --

-- Assiettes
('Assiettes', 'Assiette Grec', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Steak', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Brochettes', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Chicken', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Kefta', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Mixte', '2 viandes au choix (steak, merguez, kebab, chicken)', 12.00, NULL), --
('Assiettes', 'Assiette Royale', '3 viandes au choix (steak, merguez, kebab, chicken)', 15.00, NULL), --
('Assiettes', 'Assiette Escalope', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Poisson', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Merguez', NULL, 10.00, NULL), --
('Assiettes', 'Assiette Falafel', NULL, 10.00, NULL), --
('Assiettes', 'Menu 1 Assiette', 'Assiette au choix (sauf mixte), 1 boisson 50cl', NULL, 12.00), --

-- Salades
('Salades', 'Salade Mixte', 'Salade, tomate', 4.00, NULL), --
('Salades', 'Salade Du Chef', 'Salade, tomate, thon, maïs, concombre, olives', 6.00, NULL), --
('Salades', 'Salade Poulet', 'Salade, tomate, poulet, maïs, concombre, olives', 6.00, NULL), --
('Salades', 'Salade Saumon', 'Salade, tomate, maïs, concombre, saumon', 6.00, NULL), --

-- Barquettes
('Barquettes', 'Barquette Petite Frites', NULL, 2.00, NULL), --
('Barquettes', 'Barquette Moyenne Frites', NULL, 3.00, NULL), --
('Barquettes', 'Barquette Grande Frites', NULL, 4.00, NULL), --
('Barquettes', 'Barquette Blé Concassé', NULL, 4.00, NULL), --
('Barquettes', 'Barquette Chicken', NULL, 7.00, NULL), --
('Barquettes', 'Barquette Wings', NULL, 7.00, NULL), --
('Barquettes', 'Barquette Nuggets', NULL, 6.00, NULL), --
('Barquettes', 'Barquette Grec', NULL, 7.00, NULL), --

-- Menus Duo
('Menus Duo', 'Menu Duo 1', 'Croc, burger', NULL, 11.50), --
('Menus Duo', 'Menu Duo 2', 'Panini, burger, dessert', NULL, 14.50), --
('Menus Duo', 'Menu Duo 3', 'Tortilla, burger', NULL, 12.50), --

-- Desserts & Boissons
('Desserts', 'Dessert Tiramisu', NULL, 3.00, NULL), --
('Desserts', 'Dessert Tarte au Daim', NULL, 3.00, NULL), --
('Boissons', 'Boisson 33CL', NULL, 2.00, NULL), --
('Boissons', 'Boisson 50CL', NULL, 2.50, NULL), --
('Boissons', 'Boisson 1.5L', NULL, 3.50, NULL), --
('Boissons', 'Eau 50CL', NULL, 1.50, NULL), --
('Boissons', 'Eau 1.5L', NULL, 2.50, NULL), --
('Boissons', 'Café', NULL, 1.50, NULL), --
('Boissons', 'Thé', NULL, 1.50, NULL); --