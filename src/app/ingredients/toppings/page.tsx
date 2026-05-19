"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import { getToppings, Topping } from "../../data/toppings";
import styles from "../ingredients.module.css";

export default function SauceToppingsComponent() {
  const router = useRouter();
  const [toppings, setToppings] = useState<Topping[] | undefined>([]);
  const [filteredToppings, setFilteredToppings] = useState<Topping[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [trys, setTrys] = useState(1);

  const fetchToppings = async() => {
    const toppingsList = await getToppings();
    setToppings(toppingsList);
  }

  const filterToppings = async() => {
    const cookies = await getPreferences();
    if(cookies && toppings){
        const preferences = JSON.parse(cookies.value);
        const newToppingsList = toppings.filter((topping) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && topping.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && topping.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !topping.is_expensive) return true;
            return false;
        });
        setFilteredToppings(newToppingsList);        
    }         
  }

  useEffect(() => {
    fetchToppings();
  }, []);

  useEffect(() => {
    if(!toppings) return;

    filterToppings();
  }, [toppings]);

  const handleRandomizer = async() => {
    const randomIdx = Math.floor(Math.random() * filteredToppings.length);
    await setFood(filteredToppings[randomIdx]);
    setRes([...res, filteredToppings[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    router.push("/result");
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>Toppings</h1>
      <p>{trys} Versuche übrig!</p>
      <ul className={styles.info}>
        {res && res.map((item) => (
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