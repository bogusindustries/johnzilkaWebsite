import RecipeRandomizer from "../RecipeRandomizer/RecipeRandomizer.js"
import recipes from "../RecipeRandomizer/recipes.js"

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
            let h1Element = document.createElement("span")
            recipeIngredients.appendChild(h1Element)
            h1Element.textContent = each
        }
        
        //recipeIngredients.textContent = recipeRandomizer.recipes[randNum].ingredients
    }
    else{
        recipeIngredients.textContent = "No Ingredients"
    }
}
