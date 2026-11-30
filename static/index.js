let currentMeals = [];

document.getElementById("button").addEventListener('click', () => {
    let inputValue = document.getElementById('inputName').value;
    let details = document.getElementById("details");
    details.innerHTML = "";

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`)
        .then(response => response.json())
        .then(data => {
            const items = document.getElementById("items");
            items.innerHTML = "";
            currentMeals = [];

            if (data.meals == null) {
                document.getElementById("msg").style.display = "block";
            } else {
                document.getElementById("msg").style.display = "none";
                currentMeals = data.meals;

                data.meals.forEach(meal => {
                    let itemDiv = document.createElement("div");
                    itemDiv.className = "m-2 singleItem";
                    itemDiv.setAttribute('onclick', `details('${meal.idMeal}')`);

                    let itemInfo = `
                        <div class="card" style="width: 12rem;">
                            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
                            <div class="card-body text-center">
                                <h5 class="card-text">${meal.strMeal}</h5>
                            </div>
                        </div>
                    `;
                    itemDiv.innerHTML = itemInfo;
                    items.appendChild(itemDiv);
                });
            }
        });
});

function details(id) {
    const meal = currentMeals.find(m => m.idMeal === id);
    if (!meal) return;

    const details = document.getElementById("details");
    const items = document.getElementById("items");
    items.style.display = "none";
    details.innerHTML = "";

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        let ing = meal[`strIngredient${i}`];
        if (ing && ing.trim() !== "") {
            ingredients += `<li>${ing}</li>`;
        }
    }

    let detailsDiv = document.createElement("div");
    let detailsInfo = `
        <div class="card" style="width: 100%;">
            <div class="card-body">
                <h2 class="card-text text-center">${meal.strMeal}</h2>
                
                <h3>Ingredients:</h5>
                <ul>${ingredients}</ul>
                <h3>Making Process:</h5>
                <p>${meal.strInstructions}</p>
                <h3>Video:</h5>
                <iframe width="95%" height="300" src="${meal.strYoutube.replace("watch?v=", "embed/")}" frameborder="0" allowfullscreen></iframe>
                <br><br>
                <button onclick="goBack()" class="button">⬅️ Back to All Recipes</button><br><br><br>
            </div>
        </div>
    `;
    detailsDiv.innerHTML = detailsInfo;
    details.appendChild(detailsDiv);
}

function goBack() {
    document.getElementById("details").innerHTML = "";
    document.getElementById("items").style.display = "flex";
}
