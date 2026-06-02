"use client";

import IngredientComponent from "@/app/components/ingredient.component";

export default function VegetableComponent() {
      
   return (
     <IngredientComponent
     type={"fiber"}
     num={3}
     path={"/ingredients/sauces"}
     title={"Gemüse"}
     ></IngredientComponent>
   );
}