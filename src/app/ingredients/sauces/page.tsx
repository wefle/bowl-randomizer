"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import { getSauces, Sauce } from "../../data/sauce";
import styles from "../ingredients.module.css";

export default function SauceToppingsComponent() {
  const router = useRouter();
  const [sauces, setSauces] = useState<Sauce[] | undefined>([]);
  const [filteredSauces, setFilteredSauces] = useState<Sauce[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [trys, setTrys] = useState(1);

  const fetchSauces = async() => {
    const saucesList = await getSauces();
    setSauces(saucesList);
  }

  const filterSauces = async() => {
    const cookies = await getPreferences();
    if(cookies && sauces){
        const preferences = JSON.parse(cookies.value);
        const newSaucesList = sauces.filter((sauce) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && sauce.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && sauce.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !sauce.is_expensive) return true;
            return false;
        });
        setFilteredSauces(newSaucesList);        
    }         
  }

  useEffect(() => {
    fetchSauces();
  }, []);

  useEffect(() => {
    if(!sauces) return;

    filterSauces();
  }, [sauces]);

  const handleRandomizer = async() => {
    const randomIdx = Math.floor(Math.random() * filteredSauces.length);
    await setFood(filteredSauces[randomIdx]);
    setRes([...res, filteredSauces[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    router.push("/ingredients/toppings");
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>Soßen</h1>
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