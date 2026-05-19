"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import { Fat, getFats } from "../../data/fats";
import styles from "../ingredients.module.css";

export default function FatsComponent() {
  const router = useRouter();
  const [fats, setFats] = useState<Fat[] | undefined>([]);
  const [filteredFats, setFilteredFats] = useState<Fat[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [idxs, setIdxs] = useState<number[]>([]);
  const [trys, setTrys] = useState(2);

  const fetchFats = async() => {
    const fatsList = await getFats();
    setFats(fatsList);
  }

  const filterFats = async() => {
    const cookies = await getPreferences();
    if(cookies && fats){
        const preferences = JSON.parse(cookies.value);
        const newFatsList = fats.filter((fat) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && fat.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && fat.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !fat.is_expensive) return true;
            return false;
        });
        setFilteredFats(newFatsList);        
    }         
  }

  useEffect(() => {
    fetchFats();
  }, []);

  useEffect(() => {
    if(!fats) return;

    filterFats();
  }, [fats]);

  const handleRandomizer = async() => {
    let randomIdx = Math.floor(Math.random() * filteredFats.length);
    if(idxs.length > 0){
      if(idxs.includes(randomIdx)){
        randomIdx += 1;
        if(randomIdx >= filteredFats.length) randomIdx = 0;
      }      
      setIdxs([...idxs, randomIdx]);
    }
    else{
      setIdxs([randomIdx]);
    }
    await setFood(filteredFats[randomIdx]);
    setRes([...res, filteredFats[randomIdx].name]);
    setTrys(trys-1);  
  }

  const handleNavigation = () => {
    router.push("/ingredients/vegetables");
  }

  return (
    <main className={styles.ingredientsContainer}>
      <h1>Fette</h1>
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