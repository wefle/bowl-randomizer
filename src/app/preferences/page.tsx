"use client";

import { useRouter } from "next/navigation";
import { createPreferences } from "../cookies/preferences";
import { useActionState, useEffect, useRef, useState } from "react";
import styles from "./preferences.module.css";
import { getCarbs, setCarbs } from "../data/carbs";
import { getProtein, setProtein } from "../data/protein";
import { getFats, setFats } from "../data/fats";
import { getVegetables, setVegetables } from "../data/vegetables";
import { getSauces, setSauces } from "../data/sauce";
import { getToppings, setToppings } from "../data/toppings";

const initialState = { success: false, error: '' };

export default function Preferences() {
  const router = useRouter();
  const [state, formAction] = useActionState(createPreferences, initialState);
  const [msg, setMsg] = useState("");
  const [carbs, _setCarbs] = useState<any[]>([]);
  const [protein, _setProtein] = useState<any[]>([]);
  const [fats, _setFats] = useState<any[]>([]);
  const [vegetable, _setVegetables] = useState<any[]>([]);
  const [sauces, _setSauces] = useState<any[]>([]);
  const [topping, _setTopping] = useState<any[]>([]);
  const [checkedItems, setCheckedItems] = useState<any>({});
  const popUpContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchFoodLists();
  },[]);

  useEffect(() => {
    const allItems = [
      ...carbs,
      ...protein,
      ...fats,
      ...vegetable,
      ...sauces,
      ...topping
    ];
    const initialChecked: any = {};
    allItems.forEach((item) => {
      initialChecked[item.id] = true;
    });
    setCheckedItems(initialChecked);
  },[carbs, protein, fats, vegetable, sauces, topping]);

  useEffect(() => {
    if(state.success) router.push("/ingredients/carbs");
    else {
      if(state.error) setMsg(state.error);
    }
  }, [state]);

  const fetchFoodLists = async() => { 
    const carbList = await getCarbs();
    if(carbList) _setCarbs(carbList);

    const proteinList = await getProtein();
    if(proteinList) _setProtein(proteinList);

    const fatsList = await getFats();
    if(fatsList) _setFats(fatsList);

    const vegList = await getVegetables();
    if(vegList) _setVegetables(vegList);

    const sauceList = await getSauces();
    if(sauceList) _setSauces(sauceList);

    const toppingsList = await getToppings();
    if(toppingsList) _setTopping(toppingsList);
  }

  const handleChange = (event: any) => {
    if(event.target.value === "custom"){
      if(popUpContainer.current) popUpContainer.current.style.display = "flex";
    }
  }

  const toggleItem = (id: number) => {
    setCheckedItems((prev: any) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  const handleSubmit = async(event: any) => {
    event.preventDefault();
    const selectedCarbs = carbs.filter((item) => checkedItems[item.id]);
    await setCarbs(selectedCarbs);
    const selectedProtein = protein.filter((item) => checkedItems[item.id]);
    await setProtein(selectedProtein);
    const selectedFats = fats.filter((item) => checkedItems[item.id]);
    await setFats(selectedFats);
    const selectedVegetables = vegetable.filter((item) => checkedItems[item.id]);
    await setVegetables(selectedVegetables);
    const selectedSauces = sauces.filter((item) => checkedItems[item.id]);
    await setSauces(selectedSauces);
    const selectedTopping = topping.filter((item) => checkedItems[item.id]);
    await setToppings(selectedTopping);
    if(popUpContainer.current) popUpContainer.current.style.display = "none";
  }

  return (
    <main className={styles.preferences}>
      <h1>Persönliche Präferenzen</h1>
      <form action={formAction}>
        <div className={styles.formGroup}>
            <label htmlFor="dietary">Hast du eine bestimmte Ernährungsweise?</label>
            <select name="dietary" id="dietary" onChange={handleChange}>
                <option value={"no"}>Nein</option>
                <option value={"vegan"}>Vegan</option>
                <option value={"vegetarian"}>Vegetarisch</option>
                <option value={"custom"}>Benutzerdefiniert</option>
            </select>
        </div>
        <div className={styles.formGroup}>
            <label htmlFor="budget">Hast du ein Buget?</label>
            <select name="budget" id="budget">
                <option value={"no"}>Nein</option>
                <option value={"yes"}>Ja</option>
            </select>
        </div>
        <div className={styles.formGroup}>
            <label htmlFor="calories">Wie hoch sollen die Gesamtkalorien sein?</label>
            <input type="number" name="calories" id="calories" placeholder="600" required></input>
        </div>
        <p className={styles.msg}>{msg}</p>
        <button type="submit">Weiter</button>
      </form>
      <div ref={popUpContainer} className={styles.popUp}>
        <form onSubmit={handleSubmit}>
          <h2>Benutzerdefinierte Liste</h2>
          <div className={styles.bigScrollContainer}>          
            <div className={styles.formGroup}>
              <label>Kohlenhydrate</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {carbs && carbs.map((item) => (
                  <label key={item.id}><input                   
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
            <div className={styles.formGroup}>
              <label>Proteine</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {protein && protein.map((item) => (
                  <label key={item.id}><input                   
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
            <div className={styles.formGroup}>
              <label>Fette</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {fats && fats.map((item) => (
                  <label key={item.id}><input                    
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
            <div className={styles.formGroup}>
              <label>Gemüse</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {vegetable && vegetable.map((item) => (
                  <label key={item.id}><input                    
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
            <div className={styles.formGroup}>
              <label>Soßen</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {sauces && sauces.map((item) => (
                  <label key={item.id} ><input                   
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
            <div className={styles.formGroup}>
              <label>Toppings</label>
              <div className={`${styles.formGroup} ${styles.scrollContainer}`}>
                {topping && topping.map((item) => (
                  <label key={item.id} ><input                   
                  type="checkbox" 
                  checked={checkedItems[item.id] ?? true}
                  onChange={() => toggleItem(item.id)}
                  ></input> {item.name}</label>
                ))}
              </div>            
            </div>
          </div>          
          <button type="submit">Abschließen</button>
        </form>
      </div>
    </main>
  );
}