import RecipeRandomizer from "./RecipeRandomizer/RecipeRandomizer.js"
import recipes from "./RecipeRandomizer/recipes.js"
import "./style.css"


const mainContent = document.querySelector(".mainContent")
mainContent.style.display = "block"

const recipeRandomizer = new RecipeRandomizer(recipes)
let randNum = 0

const recipeTitle = document.getElementById("recipeTitle")
const recipeDescription = document.getElementById("recipeDescription")
const recipeIngredients = document.getElementById("recipeIngredients")

const randomButton = document.getElementById("randomButton")
randomButton.addEventListener("click", () => {
    getRecipe()
    setRecipeTitle()
    setRecipeDescription()
    setRecipeIngredients()
})

const getRecipe = () =>{
    // Create random whole number between 0 and length of recipe library
    randNum = Math.floor(Math.random() * (recipeRandomizer.recipes.length))
}

const setRecipeTitle = () =>{
    // Set recipe title DOM text to recipe library at index randNum
    recipeTitle.textContent = recipeRandomizer.recipes[randNum].name
}

const setRecipeDescription = () =>{
    // Check if recipe has a description and set DOM text accrodingly
    if(recipeRandomizer.recipes[randNum].description){
        recipeDescription.textContent = recipeRandomizer.recipes[randNum].description
    }
    else{
        recipeDescription.textContent = " No Description"
    }
}

const setRecipeIngredients = () =>{
    if(recipeRandomizer.recipes[randNum].ingredients){
        recipeIngredients.textContent = ""
        for(const each of recipeRandomizer.recipes[randNum].ingredients){
            let containerElement = document.createElement("div")
            recipeIngredients.appendChild(containerElement)
            
            let imageElement = document.createElement("div")
            containerElement.appendChild(imageElement)
            imageElement.innerHTML = `<img src = "${each.image}">`
            imageElement.classList.add("ingredientImage")

            let textElement = document.createElement("div")
            containerElement.appendChild(textElement)
            textElement.classList.add("ingredientText")


            let nameElement = document.createElement("span")
            textElement.appendChild(nameElement)
            nameElement.textContent = each.name

            let amountElement = document.createElement("span")
            textElement.appendChild(amountElement)
            amountElement.textContent = each.amount

            containerElement.classList.add("ingredientWrapper")

        }
        
        //recipeIngredients.textContent = recipeRandomizer.recipes[randNum].ingredients
    }
    else{
        recipeIngredients.textContent = "No Ingredients"
    }
}
