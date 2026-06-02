"use client";

import IngredientComponent from "@/app/components/ingredient.component";

export default function SauceToppingsComponent() {
    
      return (
        <IngredientComponent
        type={"sauce"}
        num={1}
        path={"/ingredients/toppings"}
        title={"Soßen"}
        ></IngredientComponent>
      );
}