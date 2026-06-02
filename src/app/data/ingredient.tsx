"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Ingredient{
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

export const getIngredient = async(type: string) => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category=$1", [type]);
        const cookieStore = await cookies();
        const ingredientCookies = cookieStore.get(type);
        if(ingredientCookies){
            const filteredList = JSON.parse(ingredientCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Zutaten", e);
    }
}

export const setIngredient = async(filteredCarbs: any, type: string) => {
    const cookieStore = await cookies();
    cookieStore.set(type, JSON.stringify(filteredCarbs));
}

export const deleteIngredient = async(type: string) => {
    const cookieStore = await cookies();
    cookieStore.delete(type);
}
