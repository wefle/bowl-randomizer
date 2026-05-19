"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import { getVegetables, Vegetable } from "../../data/vegetables";
import styles from "../ingredients.module.css";

export default function VegetableComponent() {
  const router = useRouter();
  const [vegetables, setVegetables] = useState<Vegetable[] | undefined>([]);
  const [filteredVegetables, setFilteredVegetables] = useState<Vegetable[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [idxs, setIdxs] = useState<number[]>([]);
  const [trys, setTrys] = useState(3);

  const fetchVegetables = async() => {
    const vegetalesList = await getVegetables();
    setVegetables(vegetalesList);
  }

  const filterVegetables = async() => {
    const cookies = await getPreferences();
    if(cookies && vegetables){
        const preferences = JSON.parse(cookies.value);
        const newVegetableList = vegetables.filter((vegetable) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && vegetable.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && vegetable.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !vegetable.is_expensive) return true;
            return false;
        });
        setFilteredVegetables(newVegetableList);        
    }         
  }

  useEffect(() => {
    fetchVegetables();
  }, []);

  useEffect(() => {
    if(!vegetables) return;

    filterVegetables();
  }, [vegetables]);

  const handleRandomizer = async() => {
    let randomIdx = Math.floor(Math.random() * filteredVegetables.length);
    if(idxs.length > 0){
      if(idxs.includes(randomIdx)){
        randomIdx += 1;
        if(randomIdx >= filteredVegetables.length) randomIdx = 0;
      }      
      setIdxs([...idxs, randomIdx]);
    }
    else{
      setIdxs([randomIdx]);
    }
    await setFood(filteredVegetables[randomIdx]);
    setRes([...res, filteredVegetables[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    router.push("/ingredients/sauces");
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>Gemüse</h1>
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