"use server";

import { cookies } from "next/headers"

export const getPreferences = async() => {
    const cookieStore = await cookies();
    const preferences = cookieStore.get('preferences');
    if(preferences) return preferences;
    else return null;
}

export const setPreferences = async(data: {}) => {
    const cookieStore = await cookies();
    cookieStore.set('preferences', JSON.stringify(data));
}

export const createPreferences = async(initialState: any, formData: FormData) => {
    try{
        const dietary = formData.get("dietary")?.toString();
        const budget = formData.get("budget")?.toString();
        const calories = formData.get("calories")?.toString();

        console.log(calories)

        if(calories && parseInt(calories) < 1){
            return {success: false, error: 'Gesamtkalorien müssen einen Wert von mehr als 0 haben.' };
        }
        else{
            await setPreferences({has_dietary: dietary, has_buget: budget, calories: calories});
            return {success: true};
        }        
    }
    catch(e){
        console.error("Ein Fehler ist beim Speichern der Cookies entstanden.", e);
        return { success: false, error: 'Ein Fehler ist beim Speichern der Cookies entstanden.' };
    }    
}
