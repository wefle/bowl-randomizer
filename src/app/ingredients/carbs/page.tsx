"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Carb, getCarbs } from "../../data/carbs";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import styles from "../ingredients.module.css";

export default function CarbsComponent() {
  const router = useRouter();
  const [carbs, setCarbs] = useState<Carb[] | undefined>([]);
  const [filteredCarbs, setFilteredCarbs] = useState<Carb[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [trys, setTrys] = useState(1);

  const fetchCarbs = async() => {
    const carbsList = await getCarbs();
    setCarbs(carbsList);
  }

  const filterCarbs = async() => {
    const cookies = await getPreferences();
    if(cookies && carbs){
        const preferences = JSON.parse(cookies.value);
        const newCarbsList = carbs.filter((carb) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && carb.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && carb.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !carb.is_expensive) return true;
            return false;
        });
        setFilteredCarbs(newCarbsList);        
    }         
  }

  useEffect(() => {
    fetchCarbs();
  }, []);

  useEffect(() => {
    if(!carbs) return;

    filterCarbs();
  }, [carbs]);

  const handleRandomizer = async() => {
    const randomIdx = Math.floor(Math.random() * filteredCarbs.length);
    await setFood(filteredCarbs[randomIdx]);
    setRes([...res, filteredCarbs[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    router.push("/ingredients/protein");
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>Kohlenhydrate</h1>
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