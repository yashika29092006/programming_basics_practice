async function fetchRecipes() {
    try {
        const response = await fetch("https://dummyjson.com/recipes");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        displayRecipes(data.recipes);

    } catch (error) {
        console.log("Error:", error);
    }
}

function displayRecipes(recipes) {
    const container = document.getElementById("recipe-container");

    recipes.forEach(recipe => {
        const card = document.createElement("div");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <h3>${recipe.name}</h3>
            <p><strong>Cuisine:</strong> ${recipe.cuisine}</p>
            <p><strong>Rating:</strong> ${recipe.rating}</p>
        `;

        container.appendChild(card);
    });
}

fetchRecipes();