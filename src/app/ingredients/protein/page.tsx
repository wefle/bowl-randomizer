"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getPreferences } from "../../cookies/preferences";
import { setFood } from "../../cookies/food";
import { getProtein, Protein } from "../../data/protein";
import styles from "../ingredients.module.css";

export default function ProteinComponent() {
  const router = useRouter();
  const [protein, setProtein] = useState<Protein[] | undefined>([]);
  const [filteredProtein, setFilteredProtein] = useState<Protein[]>([]);
  const [res, setRes] = useState<string[]>([]);
  const [idxs, setIdxs] = useState<number[]>([]);
  const [trys, setTrys] = useState(2);

  const fetchProtein = async() => {
    const proteinList = await getProtein();
    setProtein(proteinList);
  }

  const filterProtein = async() => {
    const cookies = await getPreferences();
    if(cookies && protein){
        const preferences = JSON.parse(cookies.value);
        const newProteinList = protein.filter((p) => {
            //dietary
            if(preferences.has_dietary != "no"){
                if(preferences.has_dietary === "vegan" && p.is_vegan) return true;
                if(preferences.has_dietary === "vegetarian" && p.is_vegetarian) return true;
            }
            //budget
            if(preferences.has_buget === "no") return true;
            if(preferences.has_buget === "yes" && !p.is_expensive) return true;
            return false;
        });
        setFilteredProtein(newProteinList);        
    }         
  }

  useEffect(() => {
    fetchProtein();
  }, []);

  useEffect(() => {
    if(!protein) return;

    filterProtein();
  }, [protein]);

  const handleRandomizer = async() => {
    let randomIdx = Math.floor(Math.random() * filteredProtein.length);
    if(idxs.length > 0){
      if(idxs.includes(randomIdx)){
        randomIdx += 1;
        if(randomIdx >= filteredProtein.length) randomIdx = 0;
      } 
      setIdxs([...idxs, randomIdx]);  
    }
    else{
      setIdxs([randomIdx]);
    }
    await setFood(filteredProtein[randomIdx]);
    setRes([...res, filteredProtein[randomIdx].name]);
    setTrys(trys-1);
  }

  const handleNavigation = () => {
    router.push("/ingredients/fats");
  }
  return (
    <main className={styles.ingredientsContainer}>
      <h1>Proteine</h1>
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