# Bowl-Randomizer

Eine kleine Webanwendung, die per Zufall (leckere) Bowl-Rezepte zusammenstellt.
Zutaten werden dabei kategoriebezogen (z. B. Proteine, Kohlenhydrate, Gemüse) zufällig
aus einer Datenbank gezogen.
Ernährungspräferenzen wie vegan, vegetarisch oder eine benutzerdefinierte Zutatenliste lassen sich individuell festlegen. Die Portionsmengen
werden automatisch anhand eines gewählten Kalorienziels berechnet.

## Screenshots

### Willkommen-Seite
![Welcome Screen](./screenshots/welcome-screen.png)

### Präferenzen
![Preferences Screen](./screenshots/preferences-screen.png)

#### Benutzerdefinierte Liste für Zutaten
![Custom List Screen](./screenshots/custom-list-screen.png)

### Zutaten (Bsp. Proteine)
![Ingredients Screen](./screenshots/ingredients-screen.png)

### Ergebnis
![Result Screen](./screenshots/result-screen.png)

---

## Projektstruktur
```
bowl-randomizer/
├── database/
|   ├── 01_init.sql
│   └── 02_seed.sql
|
├── src/
|   ├── app/ 
|       ├── api/       
|       │   ├── ingredients/       
|       │       └── route.ts
|       ├── cookies/
|       │   ├── preferences.tsx
|       │   └── food.tsx  
|       ├── data/
|       │   ├── carbs.tsx 
|       │   ├── fats.tsx  
|       │   ├── ...       
|       │   └── vegetables.tsx 
|       ├── ingredients/
|       │   ├── carbs/       
|       │       └── page.tsx      
|       │   ├── .../        
|       │   ├── vegetables/       
|       │       └── page.tsx    
|       │   └── ingredients.module.css   
|       ├── preferences/
|       │   ├── page.tsx       
|       │   └── preferences.module.css        
|       └── result/
|       │   ├── page.tsx       
|       │   └── result.module.css   
|       ├── globals.css
|       ├── layout.tsx
|       ├── page.tsx
|       └── page.module.css
|      
|   └── lib/
|       └── db.ts      
|  
├── .env.local
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## Setup & Start

### 1. In das Projektverzeichnis gehen
cd bowl-randomizer

### 2. .env.local Datei anlegen
DATABASE_URL=postgresql://b_user:super_secret_pwd@db:5432/b_db
NEXT_PUBLIC_API_URL=http://localhost:3000

### 3. Anwendung starten
docker compose up --build

### 4. Anwendung öffnen
Öffne http://localhost:3000 im Browser.

---

## API-Endpunkte
 
| Methode | Pfad               | Beschreibung                          |
|---------|--------------------|---------------------------------------|
|  GET    | /api/ingredients   | Alle Zutaten abrufen                  |
|  POST   | /api/ingredients   | Neue Zutat erstellen                  |
