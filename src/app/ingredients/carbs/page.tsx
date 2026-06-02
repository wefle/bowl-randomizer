"use client";

import IngredientComponent from "@/app/components/ingredient.component";

export default function CarbsComponent() {

  return (
    <IngredientComponent
    type={"carbs"}
    num={1}
    path={"/ingredients/protein"}
    title={"Kohlenhydrate"}
    ></IngredientComponent>
  );
}