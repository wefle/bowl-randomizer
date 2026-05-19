"use client";

import { useEffect, useState } from "react";
import { deleteFood, getFood } from "../cookies/food";
import { useRouter } from "next/navigation";
import { getPreferences } from "../cookies/preferences";
import styles from "./result.module.css";

interface Overview{
    cals: number,
    carbs: number,
    protein: number,
    fats: number,
    fiber: number
}

export default function ResultComponent() {
    const router = useRouter();
    const [result, setResult] = useState<any[]>([]);
    const [totalGrams, setTotalGrams] = useState<any[]>([]);
    const [totalCals, setTotalCals] = useState<Overview | null>(null);

    const fetchFood = async() => {
        const cookies = await getFood();
        if(cookies){
            const food = JSON.parse(cookies.value);
            setResult(food);
            await deleteFood();
        }
    }

    const calcGram = async() => {
        const cookies = await getPreferences();
        if(cookies){
            const preferences = JSON.parse(cookies.value);
            const calories = preferences.calories;

            const MIN_GRAMS = {
                carbs:   80,
                protein: 60,
                fats:    15,   
                fiber:   100,
            };
            
            const baseCalList = result.map(res => {
                const cat = res.category;
                let minGrams = 10;
                if(cat === "carbs") minGrams = MIN_GRAMS.carbs;
                if(cat === "protein") minGrams = MIN_GRAMS.protein;
                if(cat === "fats") minGrams = MIN_GRAMS.fats;
                if(cat === "fiber") minGrams = MIN_GRAMS.fiber;
                return { id: res.id, category: cat, grams: minGrams };
            });

            const baseTotalCals = baseCalList.reduce((sum, item) => {
                const res = result.find(res => res.id === item.id);
                const kcalPer100g = (res.carbs_g * 4) + (res.protein_g * 4) 
                                    + (res.fats_g * 9) + (res.fiber_g * 2);
                return sum + (item.grams / 100) * kcalPer100g;
            }, 0);

            const scaleFactor = calories / baseTotalCals;

            const calList = baseCalList.map(item => ({
                ...item,
                grams: Math.round(item.grams * scaleFactor),
            }));
            setTotalGrams(calList);
        }
    }

    const calcOverview = () => {
        const overview = result.reduce((prev, curr) => {
            const item = totalGrams.find((item) => item.id === curr.id);
            if(item){
                const factor = item.grams / 100;
                return {
                    cals: prev.cals + (curr.calories * factor),
                    carbs: prev.carbs + (curr.carbs_g * factor),
                    protein: prev.protein + (curr.protein_g * factor),
                    fats: prev.fats + (curr.fats_g * factor),
                    fiber: prev.fiber + (curr.fiber_g * factor)
                }
            }
        }, { cals: 0, carbs: 0, protein: 0, fats: 0, fiber: 0 });
        setTotalCals(overview);
    }
    
    useEffect(() => {
        fetchFood();
    },[]);
    
    useEffect(() => {
        calcGram();
    },[result]); 

    useEffect(() => {
        calcOverview();
    },[result, totalGrams]); 

    const handleNavigation = () => {
        router.push("/");
    }

    return (
        <main className={styles.resultContainer}>
        <h1>Deine Bowl</h1>
        <div className={styles.resultListContainer}>
            <div className={styles.resultList}>
                <h2>Kohlenhydrate:</h2>
                <ul>
                {result && result.map((res) => (
                    (res.category === "carbs" && (
                        <li key={res.id}>
                            <span>{res.name}</span>
                            {totalGrams.map((cal) => (
                                (cal.id === res.id && (
                                    <span key={cal.id}>Menge: {cal.grams} gr</span>
                                ))
                            ))}
                        </li>
                    ))            
                ))}           
                </ul>
                <h2>Proteine:</h2>
                <ul>
                {result && result.map((res) => (
                    (res.category === "protein" && (
                        <li key={res.id}>
                            <span>{res.name}</span>
                            {totalGrams.map((cal) => (
                                (cal.id === res.id && (
                                    <span key={cal.id}>Menge: {cal.grams} gr</span>
                                ))
                            ))}
                        </li>
                    ))            
                ))}           
                </ul>
                <h2>Fette:</h2>
                <ul>
                {result && result.map((res) => (
                    (res.category === "fats" && (
                        <li key={res.id}>
                            <span>{res.name}</span>
                            {totalGrams.map((cal) => (
                                (cal.id === res.id && (
                                    <span key={cal.id}>Menge: {cal.grams} gr</span>
                                ))
                            ))}
                        </li>
                    ))            
                ))}           
                </ul>
                <h2>Gemüse:</h2>
                <ul>
                {result && result.map((res) => (
                    (res.category === "fiber" && (
                        <li key={res.id}>
                            <span>{res.name}</span>
                            {totalGrams.map((cal) => (
                                (cal.id === res.id && (
                                    <span key={cal.id}>Menge: {cal.grams} gr</span>
                                ))
                            ))}
                        </li>
                    ))            
                ))}           
                </ul>
                <h2>Soßen und Topping:</h2>
                <ul>
                {result && result.map((res) => (
                    ((res.category === "sauce" ||  res.category === "topping") && (
                        <li key={res.id}>
                            <span>{res.name}</span>
                            {totalGrams.map((cal) => (
                                (cal.id === res.id && (
                                    <span key={cal.id}>Menge: {cal.grams} gr</span>
                                ))
                            ))}
                        </li>
                    ))            
                ))}           
                </ul>
            </div>
        </div>
        <h2>Übersicht:</h2>
        {totalCals && (
            <div className={styles.overviewContainer}>
                <div><span>Kalorien:</span><span>~{Math.floor(totalCals.cals)} kcal</span></div>
                <div><span>Kohlenhydrate:</span><span>~{Math.floor(totalCals.carbs)}g</span></div>
                <div><span>Eiweiße:</span><span>~{Math.floor(totalCals.protein)}g</span></div>
                <div><span>Fette:</span><span>~{Math.floor(totalCals.fats)}g</span></div>
                <div><span>Ballaststoffe:</span><span>~{Math.floor(totalCals.fiber)}g</span></div>
            </div>
        )}  
        <h2>Guten Appetit!</h2>      
        <button onClick={handleNavigation}>Nochmal?</button>
        </main>
    );
}