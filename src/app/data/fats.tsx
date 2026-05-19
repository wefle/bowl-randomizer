"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Fat{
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

export const getFats = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='fats'");
        const cookieStore = await cookies();
        const fatsCookies = cookieStore.get("fats");
        if(fatsCookies){
            const filteredList = JSON.parse(fatsCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Fette.", e);
    }
}
export const setFats = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("fats", JSON.stringify(filteredCarbs));
}