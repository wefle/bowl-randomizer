"use server";

import { cookies } from "next/headers"

export const getFood = async() => {
    const cookieStore = await cookies();
    const food = cookieStore.get('food');
    if(food) return food;
    else return null;
}

export const setFood = async(foodChoice: any) => {
    const cookieStore = await cookies();
    const food = cookieStore.get('food');
    if(food) {
        let foodList = JSON.parse(food.value);
        foodList.push(foodChoice);
        cookieStore.set('food', JSON.stringify(foodList));
    }
    else{
        cookieStore.set('food', JSON.stringify([foodChoice]));
    }
}

export const deleteFood = async() => {
    const cookieStore = await cookies();
    cookieStore.delete('food');
}
