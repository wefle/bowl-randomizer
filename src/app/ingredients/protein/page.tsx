"use client";

import IngredientComponent from "@/app/components/ingredient.component";

export default function ProteinComponent() {
  
    return (
      <IngredientComponent
      type={"protein"}
      num={2}
      path={"/ingredients/fats"}
      title={"Proteine"}
      ></IngredientComponent>
    );
}