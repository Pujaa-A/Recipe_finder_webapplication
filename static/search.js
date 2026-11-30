
const recipes = [
  {
    name: "Paneer Butter Masala",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2014/11/paneer-butter-masala-recipe-2.jpg",
    ingredients: [
      "Paneer", "Butter", "Tomatoes", "Onions", "Garlic", "Ginger", "Cream", "Cashews", "Red chili powder", "Garam masala", "Salt", "Kasuri methi"
    ],
    steps: [
      "Heat butter and sauté onions, garlic, and tomatoes till soft.",
      "Blend with soaked cashews into a smooth paste.",
      "Cook paste with red chili powder, salt, garam masala.",
      "Add paneer cubes and cream, simmer gently.",
      "Garnish with kasuri methi and serve hot."
    ],
    video: "https://www.youtube.com/embed/_oMCz-xi34U?si=n-aapS8oaZBFYNRS"   },
  {
    name: "Masala Dosa",
    image: "https://static.toiimg.com/thumb/54289752.cms?imgsize=495844&width=800&height=800",
    ingredients: [
      "Dosa batter", "Boiled potatoes", "Onions", "Green chilies", "Mustard seeds", "Curry leaves", "Urad dal", "Ginger", "Turmeric", "Salt", "Oil", "Coriander"
    ],
    steps: [
      "Heat oil and add mustard seeds, urad dal, curry leaves.",
      "Add onions, green chilies, ginger; sauté well.",
      "Add turmeric, salt, and mashed potatoes; mix well.",
      "Spread dosa batter on hot tawa and add potato mix.",
      "Fold and serve crispy dosa with chutney."
    ],
    video: "https://www.youtube.com/embed/BfyGjr4vgOc?si=Y2aw2vDoqA4_iPKn"
  },
  {
    name: "chicken Biryani",
    image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/07/Chicken-Biryani-Recipe.jpg",
    ingredients: [
      "Basmati rice", "Chicken", "Yogurt", "Fried onions", "Mint leaves", "Coriander", "Ginger garlic paste", "Garam masala", "Green chilies", "Lemon juice", "Saffron", "Milk", "Salt"
    ],
    steps: [
      "Marinate chicken with yogurt, spices, ginger garlic paste.",
      "Layer half-cooked rice over marinated chicken.",
      "Add fried onions, mint, coriander, saffron milk.",
      "Seal the pot and cook on dum (slow flame).",
      "Fluff and serve with raita."
    ],
    video: "https://www.youtube.com/embed/nf9tq7cNkTQ?si=IvBfhs0c7JlEHxBv"
  },
  {
    name: "sambar",
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/sambar.jpg",
    ingredients: [
      "½ cup toor dal (kandi pappu)", "1 onion (chopped)", "1 tomato (chopped) ", "1 carrot, 1 drumstick, or any vegetables (cut pieces)", "1 tsp tamarind paste or lemon-sized tamarind soaked in water", "1 tsp sambar powder", "¼ tsp turmeric", "½ tsp mustard seeds,¼ tsp cumin seeds", "1 dry red chili", "Few curry leaves", "oil",
    ],
    steps: [
      "Wash and pressure cook toor dal with water and turmeric until soft. Mash it well.",
      "In another pot, boil vegetables with little salt and turmeric until soft.",
      "Add the mashed dal, tamarind juice, sambar powder, and a little more water to the vegetables. Boil for 5–10 minutes.",
      "In a small pan, heat oil/ghee. Add mustard seeds, cumin, red chili, curry leaves, and hing. Let them splutter..",
      "Add the tempering to the sambar. Mix well and serve hot with rice, idli, dosa, or vada."
    ],
    video: "https://www.youtube.com/embed/zOJEc_3_Ng8?si=DrEEKD3bamcLVdd8"
  },
  {
    name: "Aloo Paratha",
    image: "https://www.whiskaffair.com/wp-content/uploads/2020/06/Aloo-Paratha-2-3.jpg",
    ingredients: [
      "Wheat flour", "Boiled potatoes", "Green chilies", "Ginger", "Coriander", "Carom seeds", "Red chili powder", "Salt", "Garam masala", "Ghee", "Onions", "Butter"
    ],
    steps: [
      "Mix mashed potatoes with spices, herbs and onions.",
      "Knead dough and roll into small circles.",
      "Stuff with potato filling and roll flat.",
      "Roast on hot tawa with ghee till golden.",
      "Serve hot with butter, curd or pickle."
    ],
    video: "https://www.youtube.com/embed/VIQ9gpEdPcI?si=OeiZwkgsf47WdwSF"
  },
  {
    name: "veg biryani",
    image: "https://i.ytimg.com/vi/Do7ZdUodDdw/maxresdefault.jpg",
    ingredients: [
      "2 cups rice (basmati)","2 onions","1 tomato","2 green chilies","1 spoon ginger-garlic paste","2 cups mixed vegetables","½ cup curd","Few mint and coriander leaves","1 spoon chili powder","½ spoon turmeric","1 spoon biryani masala","Salt to taste","2 spoons ghee or oil","Few spices","Little saffron milk(optional)" 
    ],
    steps: [
      "Boil rice with a little salt and spices. Don’t overcook. Keep aside.",
      "In a pan, fry onions in oil. Add ginger-garlic paste, chilies, tomato. Then add vegetables, spices, curd, and mint/coriander. Cook till soft.",
      "In another pan, first put cooked vegetables, then rice. Repeat layers. Add saffron milk and ghee on top.",
      "Cover the lid. Cook on very low flame for 15 minutes.",
      "Biryani is ready! Eat with curd or raita."
    ],
    video: "https://www.youtube.com/embed/S5Ngh6CFRmc?si=e4N-YNF4a7SSIsIA"
  },
  {
    name: "pakoda",
    image: "https://i.ytimg.com/vi/qfZ3axZV48A/maxresdefault.jpg",
    ingredients: [
      "1 cup besan (gram flour)", "1 onion (sliced thin)", "1 green chili ", "Ginger", "water", "A few curry leaves", "Red chili powder", "Salt", "Onions", "Oil "
    ],
    steps: [
      "In a bowl, add besan, sliced onions, green chili, spices, and salt. Add little water and mix – batter should be thick.",
      "Pour oil in a deep pan and heat it on medium flame.",
      "STake small portions of the mixture and drop them into the hot oil. Fry until golden brown.",
      "Remove and serve hot with chutney or ketchup.",
     
    ],
    video: "https://www.youtube.com/embed/qfZ3axZV48A?si=0R5cilnX545uOQa9"
  },
  {
    name: "halwa",
    image: "https://www.spicebangla.com/wp-content/uploads/2018/11/Semolina-Halwa.webp",
    ingredients: [
      "1 cup suji (rava / semolina)", "1 cup sugar", "2½ cups water ", "4 tbsp ghee ", "5-6 cashews", "4-5 raisins (optional)", "2 cardamoms (crushed) "
    ],
    steps: [
      "Heat ghee in a pan, fry cashews and raisins. Remove and keep aside.In the same ghee, add suji and roast on low flame till light golden and smells nice.",
      "In another pan, boil 2½ cups water with sugar and crushed cardamom.",
      "Slowly pour hot water into roasted suji (be careful, it splashes!). Stir well to avoid lumps.",
      "Cook for 2–3 minutes until it thickens. Add fried cashews and raisins. Mix well.",
      "Serve warm and enjoy!",
     
    ],
    video: "https://www.youtube.com/embed/bDZVKcXzClE?si=GGqUks_iL-qjl0Sm"
  },
  {
    name: "samosa",
    image: "https://www.cubesnjuliennes.com/wp-content/uploads/2020/08/Best-Mutton-Keema-Samosa-Recipe-1-500x500.jpg",
    ingredients: [
      "1 cup maida (all-purpose flour)", "2 boiled potatoes (mashed)", "½ cup boiled peas (optional) ", "½ tsp turmeric", "½ tsp garam masala", "A few coriander leaves (chopped)", "½ tsp cumin seeds ","water","onions"
    ],
    steps: [
      "Mix maida, salt, oil. Add little water and knead into a stiff dough. Rest for 20 minutes.",
      "In a pan, heat oil. Add cumin seeds, mashed potatoes,chopped onions, peas, salt, and spices. Mix well. Cool it.",
      "Roll dough into small oval shapes. Cut in half. Make a cone from each half, fill with potato mix, and seal the edges with water.",
      "Heat oil on medium flame. Fry samosas until golden and crispy.",
      "Serve with chutney or ketchup. Enjoy!",
     
    ],
    video: "https://www.youtube.com/embed/3OZn-iCGf5s?si=XnoDKRMt_tFGMQIo"
  },
];

function searchRecipes() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  const filtered = recipes.filter(recipe =>
    recipe.name.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color: white; font-size: 30px; font-weight: bold;">No recipes found!</p>`;

    return;
  }

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
    `;
    card.onclick = () => showRecipeDetails(recipe, filtered);
    container.appendChild(card);
  });
}

function showRecipeDetails(recipe, filteredRecipes) {
  const container = document.getElementById("recipeContainer");
  const paragraph = recipe.steps.join(" ");

  container.innerHTML = `
    <div class="details">
      <h2>${recipe.name}</h2>
      <h4>Ingredients:</h4>
      <ul>
        ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
      </ul>
      <h4>Making Process:</h4>
      <p>${paragraph}</p>
      <h4>Watch Video:</h4>
      <iframe width="100%" height="315" src="${recipe.video}" 
        title="YouTube video player" frameborder="0" allowfullscreen></iframe>
      <br><br>
      <button onclick="goBack('${recipe.name.replace(/'/g, "\\'")}')">⬅️ Back to Results</button>
    </div>
  `;
  window.lastSearchResults = filteredRecipes;

}

function goBack(recipeName) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = window.lastSearchResults || recipes;

  filtered.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
    `;
    card.onclick = () => showRecipeDetails(recipe, filtered);
    container.appendChild(card);
  });
}
