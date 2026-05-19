"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Vegetable{
    id: number;
    name: string;
    category: string;
    calories: number;
    carbs_g: number;
    protein_g: number;
    fats_g : number;
    fiber_g: number;
    is_vegan: boolean;
    is_vegetarian: boolean;
    is_expensive: boolean;
}

export const getVegetables = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='fiber'");
        const cookieStore = await cookies();
        const vegCookies = cookieStore.get("vegetables");
        if(vegCookies){
            const filteredList = JSON.parse(vegCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden des Gemüses.", e);
    }
}

export const setVegetables = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("vegetables", JSON.stringify(filteredCarbs));
}