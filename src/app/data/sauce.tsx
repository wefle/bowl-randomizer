"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Sauce{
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

export const getSauces = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='sauce'");
        const cookieStore = await cookies();
        const sauceCookies = cookieStore.get("sauces");
        if(sauceCookies){
            const filteredList = JSON.parse(sauceCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Soßen.", e);
    }
}
export const setSauces = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("sauces", JSON.stringify(filteredCarbs));
}