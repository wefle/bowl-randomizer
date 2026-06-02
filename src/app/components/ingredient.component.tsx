"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../data/preferences";
import { setFood } from "../data/food";
import styles from "./ingredients.module.css";
import { deleteIngredient, getIngredient, Ingredient } from "@/app/data/ingredient";

interface IngredientProps{
    type: string,
    num: number,
    path: string,
    title: string
}

export default function IngredientComponent(
    {
        type,
        num,
        path,
        title
    }:IngredientProps) {
  const router = useRouter();
  const [ingredients, setIngredients] = useState<Ingredient[] | undefined>([]);
  const [filteredIngredients, setFilteredIngredients] = useState<Ingredient[]>([]);
  const [result, setResult] = useState<string[]>([]);
  const [trys, setTrys] = useState(num);

  const fetchIngredients = async() => {
    const ingredientList = await getIngredient(type);
    console.log(ingredientList);
    setIngredients(ingredientList);
  }

  const filterIngredients = async() => {
    const cookies = await getPreferences();
    if(cookies && ingredients){
        const preferences = JSON.parse(cookies.value);
        const newCarbsList = ingredients.filter((ingredient) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && ingredient.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && ingredient.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !ingredient.is_expensive) return true;
            return false;
        });
        setFilteredIngredients(newCarbsList);        
    }         
  }

  useEffect(() => {
    fetchIngredients();
  }, []);

  useEffect(() => {
    if(!ingredients) return;

    filterIngredients();
  }, [ingredients]);

  const handleRandomizer = async() => {
    const randomIdx = Math.floor(Math.random() * filteredIngredients.length);
    await setFood(filteredIngredients[randomIdx]);
    setResult([...result, filteredIngredients[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    deleteIngredient(type);
    router.push(path);
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>{title}</h1>
      <p>{trys} Versuche übrig!</p>
      <ul className={styles.info}>
        {result && result.map((item) => (
          <li key={item}>
            <span>{item}</span>
          </li>
        ))}        
      </ul>
      {trys > 0 ? (
        <button onClick={handleRandomizer}>Würfeln</button>
      ):(
        <button onClick={handleNavigation}>Weiter</button>
      )}
    </main>
  );
}