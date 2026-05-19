"use server";

import { cookies } from "next/headers";
import pool from "../../lib/db";

export interface Topping{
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

export const getToppings = async() => {
    try{
        const result = await pool.query("SELECT * FROM ingredients WHERE category='topping'");
        const cookieStore = await cookies();
        const toppingCookies = cookieStore.get("topping");
        if(toppingCookies){
            const filteredList = JSON.parse(toppingCookies.value);
            return result.rows.filter((item) => {
                const filteredItem = filteredList.find((elem: any) => elem.id === item.id);
                if(filteredItem.checked) return true;
                return false;
            })
        }
        else return result.rows;
    }
    catch(e){
        console.error("Fehler beim Laden der Toppings.", e);
    }
}
export const setToppings = async(filteredCarbs: any) => {
    const cookieStore = await cookies();
    cookieStore.set("topping", JSON.stringify(filteredCarbs));
}