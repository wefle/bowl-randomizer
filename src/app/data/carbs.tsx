"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Carb{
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

export const getCarbs = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='carbs'");
        const cookieStore = await cookies();
        const carbsCookies = cookieStore.get("carbs");
        if(carbsCookies){
            const filteredList = JSON.parse(carbsCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Kohlenhydratdaten", e);
    }
}

export const setCarbs = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("carbs", JSON.stringify(filteredCarbs));
}
