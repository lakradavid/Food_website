// Function to generate country cards
function generateCountryCards() {
    const countryGrid = document.querySelector('.country-grid');
    countryGrid.innerHTML = '';

    cuisineData.forEach((countryData) => {
        const card = document.createElement('div');
        card.className = 'country-card';
        card.innerHTML = `
            <img src="${countryData.image}" alt="${countryData.name} cuisine">
            <div class="country-info">
                <h3>${countryData.flag} ${countryData.name}</h3>
                <p class="description">${countryData.description}</p>
                <div class="food-list">
                    <h4>Popular Dishes:</h4>
                    <ul>
                        ${countryData.popularDishes.map(dish => `
                            <li class="dish-item" data-dish="${dish}" data-country="${countryData.name}">
                                ${dish}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
        countryGrid.appendChild(card);
    });

    // Add click event listeners to dish items
    document.querySelectorAll('.dish-item').forEach(item => {
        item.addEventListener('click', () => {
            const dishName = item.getAttribute('data-dish');
            const countryName = item.getAttribute('data-country');
            showDishDetails(dishName, countryName);
        });
    });
}

// Function to show dish details in a modal
function showDishDetails(dishName, country) {
    const modal = document.createElement('div');
    modal.className = 'dish-modal';
    modal.style.display = 'flex';

    const dishImage = dishImages[dishName] || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <img src="${dishImage}" alt="${dishName}" class="dish-image">
            <h2>${dishName}</h2>
            <p class="country">From ${country}</p>
            <div class="dish-info">
                <div class="ingredients-section">
                    <h4>Ingredients</h4>
                    <ul>
                        ${getDishIngredients(dishName).map(ingredient => `<li>${ingredient}</li>`).join('')}
                    </ul>
                </div>
                <div class="preparation-section">
                    <h4>Preparation</h4>
                    <p>${getDishPreparation(dishName)}</p>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal when clicking the close button
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });

    // Close modal when clicking outside the content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Function to get dish preparation details
function getDishPreparation(dishName) {
    const preparations = {
        // Italian Dishes
        "Pizza": `1. Prepare the dough: Mix flour, water, yeast, salt, and olive oil. Knead until smooth and elastic.
2. Let the dough rise for 1-2 hours until doubled in size.
3. Preheat oven to 475°F (245°C) with a pizza stone if available.
4. Roll out the dough into a thin circle.
5. Spread tomato sauce evenly over the dough.
6. Add fresh mozzarella cheese and your favorite toppings.
7. Bake for 10-15 minutes until the crust is golden and cheese is bubbly.
8. Garnish with fresh basil leaves and a drizzle of olive oil.`,

        "Pasta": `1. Mix durum wheat semolina with water and eggs to form a dough.
2. Knead the dough until smooth and elastic.
3. Let it rest for 30 minutes.
4. Roll out the dough very thin using a pasta machine or rolling pin.
5. Cut into desired shapes (spaghetti, fettuccine, etc.).
6. Cook in boiling salted water for 2-3 minutes until al dente.
7. Drain and toss with your favorite sauce.`,

        "Risotto": `1. Heat olive oil and butter in a large pan.
2. Sauté onions until translucent.
3. Add Arborio rice and toast for 2 minutes.
4. Add white wine and cook until absorbed.
5. Gradually add hot broth, stirring constantly.
6. Cook until rice is creamy but still al dente.
7. Stir in Parmesan cheese and butter.
8. Season with salt and pepper.`,

        "Gelato": `1. Heat milk, cream, and sugar until sugar dissolves.
2. Whisk egg yolks and gradually add hot milk mixture.
3. Cook over low heat until thickened.
4. Strain and chill the mixture.
5. Add desired flavorings (vanilla, chocolate, fruit).
6. Churn in an ice cream maker.
7. Freeze until firm.`,

        // Japanese Dishes
        "Sushi": `1. Rinse sushi rice until water runs clear.
2. Cook rice with water in a rice cooker or pot.
3. Mix rice vinegar, sugar, and salt, then fold into cooked rice.
4. Let rice cool to room temperature.
5. Place a sheet of nori on a bamboo mat.
6. Spread rice evenly over nori, leaving a small border.
7. Add fillings (fish, vegetables) in the center.
8. Roll tightly using the bamboo mat.
9. Slice into pieces with a sharp, wet knife.`,

        "Ramen": `1. Prepare the broth: Simmer pork bones, chicken, and aromatics for 6-8 hours.
2. Cook ramen noodles according to package instructions.
3. Prepare toppings: Soft-boil eggs, slice pork belly, chop green onions.
4. Assemble: Place noodles in a bowl, add hot broth.
5. Arrange toppings: egg, pork, green onions, nori.
6. Serve immediately.`,

        "Tempura": `1. Mix ice-cold water with flour to make batter.
2. Heat oil to 350°F (175°C).
3. Dip seafood or vegetables in batter.
4. Fry until golden and crispy.
5. Drain on paper towels.
6. Serve with dipping sauce.`,

        "Mochi": `1. Steam glutinous rice flour until cooked.
2. Pound the rice into a smooth paste.
3. Shape into small balls.
4. Fill with sweet red bean paste or ice cream.
5. Dust with cornstarch to prevent sticking.`,

        // Mexican Dishes
        "Tacos": `1. Prepare the filling: Cook seasoned meat (beef, chicken, or pork) with onions and garlic.
2. Warm corn tortillas on a griddle or in a pan.
3. Assemble tacos: Place meat on tortillas.
4. Add toppings: chopped onions, cilantro, salsa, lime wedges.
5. Serve immediately with additional toppings on the side.`,

        "Enchiladas": `1. Prepare the sauce: Blend tomatoes, chili peppers, garlic, and spices.
2. Cook the sauce until thickened.
3. Fill corn tortillas with cooked meat, cheese, or beans.
4. Roll up the tortillas and place in a baking dish.
5. Pour sauce over the enchiladas.
6. Top with cheese.
7. Bake at 350°F (175°C) for 20 minutes until bubbly.`,

        "Guacamole": `1. Mash ripe avocados in a bowl.
2. Add lime juice, salt, and pepper.
3. Mix in chopped onions, tomatoes, and cilantro.
4. Add minced garlic and jalapeño if desired.
5. Serve immediately with tortilla chips.`,

        "Churros": `1. Bring water, butter, and salt to a boil.
2. Add flour and stir until a dough forms.
3. Cool slightly and add eggs one at a time.
4. Pipe dough into hot oil using a star tip.
5. Fry until golden brown.
6. Roll in cinnamon sugar while warm.`,

        // Indian Dishes
        "Biryani": `1. Marinate meat with yogurt and spices for 2 hours.
2. Soak basmati rice for 30 minutes.
3. Cook meat with onions, tomatoes, and spices.
4. Parboil rice with whole spices.
5. Layer rice and meat in a heavy pot.
6. Add saffron-infused milk and fried onions.
7. Seal the pot with dough and cook on low heat for 30 minutes.`,

        "Butter Chicken": `1. Marinate chicken in yogurt and spices overnight.
2. Grill or bake the chicken until cooked.
3. Prepare the sauce: Cook onions, garlic, ginger, and spices.
4. Add tomato puree and cook until oil separates.
5. Add cream and butter to the sauce.
6. Add the cooked chicken and simmer for 10 minutes.
7. Garnish with fresh cilantro.`,

        "Samosas": `1. Prepare the dough with flour, oil, and water.
2. Make the filling with spiced potatoes and peas.
3. Shape the dough into cones and fill with mixture.
4. Seal the edges and deep fry until golden.
5. Serve with chutney.`,

        "Gulab Jamun": `1. Mix milk powder, flour, and ghee to form a dough.
2. Shape into small balls.
3. Deep fry until golden brown.
4. Soak in sugar syrup flavored with cardamom and rose water.
5. Serve warm or cold.`,

        // French Dishes
        "Croissant": `1. Mix flour, yeast, sugar, salt, and milk to form a dough.
2. Roll out the dough and place butter in the center.
3. Fold the dough over the butter and roll out.
4. Repeat the folding and rolling process 3-4 times.
5. Cut into triangles and roll into croissant shapes.
6. Let rise for 2 hours.
7. Bake at 400°F (200°C) for 15-20 minutes until golden.`,

        "Ratatouille": `1. Chop vegetables: eggplant, zucchini, bell peppers, tomatoes, onions.
2. Sauté onions and garlic until soft.
3. Add eggplant and cook until slightly browned.
4. Add remaining vegetables and herbs.
5. Simmer for 30-40 minutes until vegetables are tender.
6. Season with salt and pepper.
7. Serve hot or at room temperature.`,

        "Coq au Vin": `1. Marinate chicken in red wine overnight.
2. Brown chicken in butter and set aside.
3. Sauté bacon, mushrooms, and pearl onions.
4. Add chicken back to the pot with wine and stock.
5. Simmer until chicken is tender.
6. Thicken sauce with butter and flour.
7. Serve with crusty bread.`,

        "Crème Brûlée": `1. Heat cream with vanilla bean until steaming.
2. Whisk egg yolks and sugar together.
3. Gradually add hot cream to egg mixture.
4. Strain and pour into ramekins.
5. Bake in a water bath until set.
6. Chill thoroughly.
7. Sprinkle with sugar and caramelize with a torch.`,

        // Thai Dishes
        "Pad Thai": `1. Soak rice noodles in warm water for 30 minutes.
2. Prepare the sauce: mix tamarind paste, fish sauce, sugar, and lime juice.
3. Cook protein (chicken, shrimp, or tofu) and set aside.
4. Stir-fry garlic, shallots, and eggs.
5. Add noodles and sauce, toss to combine.
6. Add bean sprouts and green onions.
7. Serve with crushed peanuts and lime wedges.`,

        "Tom Yum": `1. Bring chicken or shrimp stock to a boil.
2. Add lemongrass, kaffir lime leaves, and galangal.
3. Simmer for 5 minutes to infuse flavors.
4. Add mushrooms and cook for 2 minutes.
5. Add shrimp or chicken and cook until done.
6. Stir in lime juice, fish sauce, and chili paste.
7. Garnish with cilantro and serve hot.`,

        "Green Curry": `1. Make green curry paste with fresh herbs and spices.
2. Cook the paste in coconut milk until fragrant.
3. Add meat or vegetables and cook until tender.
4. Add more coconut milk and simmer.
5. Season with fish sauce and palm sugar.
6. Garnish with Thai basil and serve with rice.`,

        "Mango Sticky Rice": `1. Soak sticky rice for 4 hours.
2. Steam rice until cooked.
3. Mix coconut milk with sugar and salt.
4. Pour over warm rice and let absorb.
5. Serve with fresh mango slices.
6. Drizzle with additional coconut milk.`,

        // Brazilian Dishes
        "Feijoada": `1. Soak black beans overnight.
2. Cook beans with pork and beef cuts.
3. Add garlic, onions, and bay leaves.
4. Simmer for 2-3 hours until meat is tender.
5. Serve with rice, collard greens, and orange slices.
6. Accompany with farofa (toasted cassava flour).`,

        "Pão de Queijo": `1. Mix tapioca flour, milk, oil, and salt in a saucepan.
2. Cook until the mixture forms a ball.
3. Let cool slightly, then add eggs and cheese.
4. Knead until smooth.
5. Form into small balls.
6. Bake at 375°F (190°C) for 20-25 minutes until golden.`,

        "Brigadeiro": `1. Cook condensed milk, cocoa powder, and butter.
2. Stir constantly until thickened.
3. Let cool slightly.
4. Roll into balls.
5. Coat with chocolate sprinkles.
6. Chill before serving.`,

        "Açaí Bowl": `1. Blend frozen açaí pulp with banana.
2. Add a splash of juice if needed.
3. Pour into a bowl.
4. Top with granola, banana slices, and other fruits.
5. Drizzle with honey if desired.`,

        // Moroccan Dishes
        "Tagine": `1. Marinate meat with spices and olive oil.
2. Layer meat, onions, and dried fruits in the tagine pot.
3. Add broth and spices.
4. Cover and cook on low heat for 2-3 hours.
5. Add vegetables in the last hour of cooking.
6. Serve with couscous or bread.`,

        "Couscous": `1. Prepare the stew with meat and vegetables.
2. Steam couscous grains over the stew for 15 minutes.
3. Fluff the couscous with a fork.
4. Serve the stew over the couscous.
5. Garnish with fresh herbs.`,

        "Pastilla": `1. Cook chicken with spices and shred.
2. Layer phyllo dough in a pie dish.
3. Add chicken mixture and almonds.
4. Top with more phyllo and brush with butter.
5. Bake until golden.
6. Dust with powdered sugar and cinnamon.`,

        "Mint Tea": `1. Boil water with green tea leaves.
2. Add fresh mint leaves.
3. Sweeten with sugar to taste.
4. Pour from a height to create foam.
5. Serve in small glasses.`,

        // Greek Dishes
        "Moussaka": `1. Slice and salt eggplant, let sit for 30 minutes.
2. Brown ground meat with onions and spices.
3. Layer eggplant, meat sauce, and béchamel in a baking dish.
4. Top with more béchamel and cheese.
5. Bake at 350°F (175°C) for 45 minutes until golden.`,

        "Souvlaki": `1. Marinate meat in olive oil, lemon juice, and herbs.
2. Thread meat onto skewers.
3. Grill over medium heat until cooked through.
4. Serve in pita bread with tzatziki sauce.
5. Add tomatoes, onions, and fries if desired.`,

        "Baklava": `1. Layer phyllo dough with melted butter.
2. Add chopped nuts between layers.
3. Cut into diamonds or squares.
4. Bake until golden.
5. Pour hot sugar syrup over the top.
6. Let cool before serving.`,

        "Greek Salad": `1. Chop tomatoes, cucumber, and red onion.
2. Add Kalamata olives and feta cheese.
3. Dress with olive oil, lemon juice, and oregano.
4. Season with salt and pepper.
5. Serve with crusty bread.`,

        // Vietnamese Dishes
        "Pho": `1. Char onions and ginger.
2. Simmer beef bones with spices for 6-8 hours.
3. Strain the broth and season with fish sauce.
4. Cook rice noodles according to package.
5. Slice raw beef very thinly.
6. Assemble: noodles, raw beef, hot broth.
7. Add herbs, bean sprouts, and lime.`,

        "Banh Mi": `1. Prepare pickled vegetables: carrots and daikon.
2. Cook meat (pork, chicken, or tofu) with spices.
3. Slice baguette and spread with mayonnaise.
4. Layer meat, pickled vegetables, cilantro, and chili.
5. Add a dash of soy sauce or fish sauce.
6. Serve immediately.`,

        "Spring Rolls": `1. Soak rice paper in warm water.
2. Layer lettuce, herbs, and protein.
3. Add rice noodles and vegetables.
4. Roll tightly, tucking in the sides.
5. Serve with dipping sauce.`,

        "Vietnamese Coffee": `1. Add sweetened condensed milk to a glass.
2. Place Vietnamese coffee filter on top.
3. Add ground coffee and hot water.
4. Let drip slowly.
5. Stir and serve over ice if desired.`
    };

    return preparations[dishName] || "Preparation details coming soon!";
}

// Function to get dish ingredients
function getDishIngredients(dishName) {
    const ingredients = {
        // Italian Dishes
        "Pizza": [
            "Pizza dough",
            "Tomato sauce",
            "Fresh mozzarella cheese",
            "Fresh basil leaves",
            "Extra virgin olive oil",
            "Salt and pepper",
            "Optional toppings (pepperoni, mushrooms, etc.)"
        ],
        "Pasta": [
            "Durum wheat semolina",
            "Eggs",
            "Salt",
            "Water",
            "Olive oil"
        ],
        "Risotto": [
            "Arborio rice",
            "Chicken or vegetable stock",
            "White wine",
            "Onion",
            "Butter",
            "Parmesan cheese",
            "Olive oil",
            "Salt and pepper"
        ],
        "Gelato": [
            "Milk",
            "Heavy cream",
            "Sugar",
            "Egg yolks",
            "Vanilla bean or other flavorings"
        ],

        // Japanese Dishes
        "Sushi": [
            "Sushi rice",
            "Rice vinegar",
            "Sugar",
            "Salt",
            "Nori seaweed",
            "Fresh fish (salmon, tuna, etc.)",
            "Wasabi",
            "Soy sauce",
            "Pickled ginger"
        ],
        "Ramen": [
            "Ramen noodles",
            "Pork bones",
            "Chicken",
            "Soy sauce",
            "Mirin",
            "Garlic",
            "Ginger",
            "Green onions",
            "Nori",
            "Soft-boiled eggs",
            "Pork belly"
        ],
        "Tempura": [
            "All-purpose flour",
            "Ice water",
            "Egg",
            "Vegetables (sweet potato, eggplant, etc.)",
            "Seafood (shrimp, squid)",
            "Vegetable oil for frying",
            "Tempura dipping sauce"
        ],
        "Mochi": [
            "Glutinous rice flour",
            "Water",
            "Sugar",
            "Cornstarch",
            "Sweet red bean paste or ice cream"
        ],

        // Mexican Dishes
        "Tacos": [
            "Corn tortillas",
            "Seasoned meat (beef, chicken, or pork)",
            "Onions",
            "Cilantro",
            "Lime wedges",
            "Salsa",
            "Avocado or guacamole",
            "Cheese"
        ],
        "Enchiladas": [
            "Corn tortillas",
            "Chicken or beef",
            "Enchilada sauce",
            "Cheese",
            "Onions",
            "Cilantro",
            "Sour cream",
            "Avocado"
        ],
        "Guacamole": [
            "Ripe avocados",
            "Lime juice",
            "Salt",
            "Onion",
            "Tomatoes",
            "Cilantro",
            "Garlic",
            "Jalapeño pepper"
        ],
        "Churros": [
            "Water",
            "Butter",
            "Salt",
            "All-purpose flour",
            "Eggs",
            "Vegetable oil for frying",
            "Cinnamon sugar"
        ],

        // Indian Dishes
        "Biryani": [
            "Basmati rice",
            "Chicken or lamb",
            "Yogurt",
            "Onions",
            "Tomatoes",
            "Ginger-garlic paste",
            "Biryani masala",
            "Saffron",
            "Mint leaves",
            "Coriander leaves"
        ],
        "Butter Chicken": [
            "Chicken",
            "Yogurt",
            "Ginger-garlic paste",
            "Tomatoes",
            "Cream",
            "Butter",
            "Garam masala",
            "Kasuri methi",
            "Red chili powder",
            "Coriander leaves"
        ],
        "Samosas": [
            "All-purpose flour",
            "Ghee or oil",
            "Potatoes",
            "Peas",
            "Spices (cumin, coriander, garam masala)",
            "Green chilies",
            "Ginger",
            "Oil for frying"
        ],
        "Gulab Jamun": [
            "Milk powder",
            "All-purpose flour",
            "Ghee",
            "Milk",
            "Sugar",
            "Water",
            "Cardamom powder",
            "Rose water"
        ],

        // French Dishes
        "Croissant": [
            "All-purpose flour",
            "Butter",
            "Yeast",
            "Milk",
            "Sugar",
            "Salt",
            "Eggs"
        ],
        "Ratatouille": [
            "Eggplant",
            "Zucchini",
            "Bell peppers",
            "Tomatoes",
            "Onions",
            "Garlic",
            "Olive oil",
            "Herbs de Provence",
            "Salt and pepper"
        ],
        "Coq au Vin": [
            "Chicken",
            "Red wine",
            "Bacon",
            "Mushrooms",
            "Pearl onions",
            "Garlic",
            "Thyme",
            "Bay leaves",
            "Butter",
            "Flour"
        ],
        "Crème Brûlée": [
            "Heavy cream",
            "Egg yolks",
            "Sugar",
            "Vanilla bean",
            "Salt"
        ],

        // Thai Dishes
        "Pad Thai": [
            "Rice noodles",
            "Tofu or shrimp",
            "Eggs",
            "Bean sprouts",
            "Green onions",
            "Peanuts",
            "Tamarind paste",
            "Fish sauce",
            "Palm sugar",
            "Lime"
        ],
        "Tom Yum": [
            "Shrimp or chicken",
            "Lemongrass",
            "Kaffir lime leaves",
            "Galangal",
            "Chili peppers",
            "Mushrooms",
            "Fish sauce",
            "Lime juice",
            "Cilantro",
            "Tomatoes"
        ],
        "Green Curry": [
            "Green curry paste",
            "Coconut milk",
            "Meat or vegetables",
            "Thai basil",
            "Fish sauce",
            "Palm sugar",
            "Kaffir lime leaves"
        ],
        "Mango Sticky Rice": [
            "Sticky rice",
            "Coconut milk",
            "Sugar",
            "Salt",
            "Ripe mango",
            "Sesame seeds"
        ],

        // Brazilian Dishes
        "Feijoada": [
            "Black beans",
            "Pork ribs",
            "Bacon",
            "Sausage",
            "Beef",
            "Garlic",
            "Onions",
            "Bay leaves",
            "Orange",
            "Farofa"
        ],
        "Pão de Queijo": [
            "Tapioca flour",
            "Cheese",
            "Eggs",
            "Milk",
            "Oil",
            "Salt"
        ],
        "Brigadeiro": [
            "Condensed milk",
            "Cocoa powder",
            "Butter",
            "Chocolate sprinkles"
        ],
        "Açaí Bowl": [
            "Frozen açaí pulp",
            "Banana",
            "Granola",
            "Fresh fruits",
            "Honey (optional)"
        ],

        // Moroccan Dishes
        "Tagine": [
            "Lamb or chicken",
            "Onions",
            "Garlic",
            "Ginger",
            "Ras el hanout",
            "Dried fruits",
            "Honey",
            "Olive oil",
            "Preserved lemons",
            "Olives"
        ],
        "Couscous": [
            "Couscous grains",
            "Chicken or lamb",
            "Vegetables",
            "Chickpeas",
            "Raisins",
            "Almonds",
            "Olive oil",
            "Spices",
            "Herbs"
        ],
        "Pastilla": [
            "Phyllo dough",
            "Chicken",
            "Almonds",
            "Eggs",
            "Spices",
            "Butter",
            "Powdered sugar",
            "Cinnamon"
        ],
        "Mint Tea": [
            "Green tea",
            "Fresh mint leaves",
            "Sugar",
            "Water"
        ],

        // Greek Dishes
        "Moussaka": [
            "Eggplant",
            "Ground lamb or beef",
            "Onions",
            "Tomatoes",
            "Potatoes",
            "Béchamel sauce",
            "Cheese",
            "Olive oil",
            "Cinnamon",
            "Allspice"
        ],
        "Souvlaki": [
            "Pork or chicken",
            "Olive oil",
            "Lemon juice",
            "Oregano",
            "Garlic",
            "Pita bread",
            "Tzatziki sauce",
            "Tomatoes",
            "Onions",
            "French fries"
        ],
        "Baklava": [
            "Phyllo dough",
            "Walnuts or pistachios",
            "Butter",
            "Sugar",
            "Water",
            "Lemon juice",
            "Cinnamon"
        ],
        "Greek Salad": [
            "Tomatoes",
            "Cucumber",
            "Red onion",
            "Kalamata olives",
            "Feta cheese",
            "Olive oil",
            "Lemon juice",
            "Oregano",
            "Salt and pepper"
        ],

        // Vietnamese Dishes
        "Pho": [
            "Beef bones",
            "Rice noodles",
            "Beef slices",
            "Star anise",
            "Cinnamon",
            "Cardamom",
            "Ginger",
            "Onions",
            "Fish sauce",
            "Bean sprouts",
            "Thai basil",
            "Lime"
        ],
        "Banh Mi": [
            "Baguette",
            "Pork or chicken",
            "Pickled carrots",
            "Pickled daikon",
            "Cucumber",
            "Cilantro",
            "Jalapeños",
            "Mayonnaise",
            "Pâté",
            "Soy sauce"
        ],
        "Spring Rolls": [
            "Rice paper",
            "Rice noodles",
            "Lettuce",
            "Fresh herbs",
            "Protein (shrimp, pork, or tofu)",
            "Vegetables",
            "Dipping sauce"
        ],
        "Vietnamese Coffee": [
            "Vietnamese coffee grounds",
            "Sweetened condensed milk",
            "Hot water",
            "Ice (optional)"
        ]
    };

    return ingredients[dishName] || ["Ingredients list coming soon!"];
}

// Function to filter by continent
function filterByContinent() {
    const continentFilter = document.getElementById('continent-filter');
    const selectedContinent = continentFilter.value;
    
    const countryCards = document.querySelectorAll('.country-card');
    countryCards.forEach(card => {
        const countryName = card.querySelector('h3').textContent.trim();
        const countryData = cuisineData.find(data => data.name === countryName);
        
        if (selectedContinent === 'all' || countryData.continent === selectedContinent) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Function to sort countries
function sortCountries() {
    const sortFilter = document.getElementById('sort-filter');
    const sortBy = sortFilter.value;
    
    const countryGrid = document.querySelector('.country-grid');
    const cards = Array.from(countryGrid.children);
    
    cards.sort((a, b) => {
        const countryA = a.querySelector('h3').textContent.trim();
        const countryB = b.querySelector('h3').textContent.trim();
        const dataA = cuisineData.find(data => data.name === countryA);
        const dataB = cuisineData.find(data => data.name === countryB);
        
        if (sortBy === 'name') {
            return countryA.localeCompare(countryB);
        } else if (sortBy === 'popularity') {
            return dataB.popularity - dataA.popularity;
        }
    });
    
    cards.forEach(card => countryGrid.appendChild(card));
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    generateCountryCards();
    
    // Add event listeners for filters
    document.getElementById('continent-filter').addEventListener('change', filterByContinent);
    document.getElementById('sort-filter').addEventListener('change', sortCountries);
}); 