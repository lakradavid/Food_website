const cuisineData = [
    {
        name: "Italy",
        continent: "Europe",
        flag: "🇮🇹",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Pizza", "Pasta", "Risotto", "Gelato"],
        description: "Italian cuisine is known for its regional diversity, abundance of difference in taste, and is one of the most popular in the world.",
        popularity: 5
    },
    {
        name: "Japan",
        continent: "Asia",
        flag: "🇯🇵",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Sushi", "Ramen", "Tempura", "Mochi"],
        description: "Japanese cuisine emphasizes seasonal ingredients and beautiful presentation, with a focus on fresh seafood and rice.",
        popularity: 5
    },
    {
        name: "Mexico",
        continent: "North America",
        flag: "🇲🇽",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Tacos", "Enchiladas", "Guacamole", "Churros"],
        description: "Mexican cuisine is known for its bold flavors, colorful presentation, and the use of corn, beans, and chili peppers.",
        popularity: 4
    },
    {
        name: "India",
        continent: "Asia",
        flag: "🇮🇳",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Biryani", "Butter Chicken", "Samosas", "Gulab Jamun"],
        description: "Indian cuisine is characterized by its sophisticated use of spices and herbs, and the widespread practice of vegetarianism.",
        popularity: 4
    },
    {
        name: "France",
        continent: "Europe",
        flag: "🇫🇷",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Croissant", "Ratatouille", "Coq au Vin", "Crème Brûlée"],
        description: "French cuisine is known for its finesse and flavor, with a focus on quality ingredients and careful preparation.",
        popularity: 5
    },
    {
        name: "Thailand",
        continent: "Asia",
        flag: "🇹🇭",
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Pad Thai", "Tom Yum", "Green Curry", "Mango Sticky Rice"],
        description: "Thai cuisine balances five fundamental tastes: sweet, spicy, sour, bitter, and salty.",
        popularity: 4
    },
    {
        name: "Brazil",
        continent: "South America",
        flag: "🇧🇷",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Feijoada", "Pão de Queijo", "Brigadeiro", "Açaí"],
        description: "Brazilian cuisine is a fusion of indigenous, African, and Portuguese influences, with regional variations.",
        popularity: 3
    },
    {
        name: "Morocco",
        continent: "Africa",
        flag: "🇲🇦",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Tagine", "Couscous", "Pastilla", "Mint Tea"],
        description: "Moroccan cuisine is known for its rich flavors, combining sweet and savory elements with aromatic spices.",
        popularity: 3
    },
    {
        name: "Greece",
        continent: "Europe",
        flag: "🇬🇷",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Moussaka", "Souvlaki", "Baklava", "Greek Salad"],
        description: "Greek cuisine is characterized by its use of olive oil, vegetables, herbs, and grains, with a focus on fresh ingredients.",
        popularity: 3
    },
    {
        name: "Vietnam",
        continent: "Asia",
        flag: "🇻🇳",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
        popularDishes: ["Pho", "Banh Mi", "Spring Rolls", "Vietnamese Coffee"],
        description: "Vietnamese cuisine is known for its fresh ingredients, minimal use of oil, and reliance on herbs and vegetables.",
        popularity: 3
    }
];

// Function to generate country cards
function generateCountryCards() {
    const countryGrid = document.querySelector('.country-grid');
    countryGrid.innerHTML = '';

    cuisineData.forEach((countryData) => {
        const card = document.createElement('div');
        card.className = 'country-card';
        card.innerHTML = `
            <img src="${countryData.image}" alt="${countryData.name}">
            <div class="country-info">
                <h3>${countryData.name}</h3>
                <div class="special-dish">
                    <h4>Special Dish: ${countryData.specialDish.name}</h4>
                    <img src="${countryData.specialDish.image}" alt="${countryData.specialDish.name}">
                </div>
                <div class="food-list">
                    <h4>Popular Dishes:</h4>
                    <ul>
                        ${countryData.popularDishes.map(dish => `<li>${dish}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        countryGrid.appendChild(card);
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    generateCountryCards();
}); 