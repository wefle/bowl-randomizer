"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Protein{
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

export const getProtein = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='protein'");
        const cookieStore = await cookies();
        const proteinCookies = cookieStore.get("protein");
        if(proteinCookies){
            const filteredList = JSON.parse(proteinCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Eiweiße.", e);
    }
}
export const setProtein = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("protein", JSON.stringify(filteredCarbs));
}