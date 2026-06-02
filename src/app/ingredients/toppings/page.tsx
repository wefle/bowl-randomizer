"use client";

import IngredientComponent from "@/app/components/ingredient.component";

export default function SauceToppingsComponent() {
      
  return (
    <IngredientComponent
    type={"topping"}
    num={1}
    path={"/result"}
    title={"Toppings"}
    ></IngredientComponent>
  );
}