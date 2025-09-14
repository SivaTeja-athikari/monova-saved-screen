# Saved Screen App

# How to Run
Expo Snack: https://snack.expo.dev/@sivateja950/monova-assignment  (Expo: v53.0.0) 
GitHub Repo: https://github.com/SivaTeja-athikari/monova-saved-screen

# Features
- Scrollable Saved screen with **Collections, Outfits, and Items**  
- Category tabs with active state styling  
- SubTabs for filtering Collections and Items  
- Fixed height subtabs with consistent padding  
- `+ Add new` tab is dotted and disabled  
- Grid layout for Items and vertical list for Collections/Outfits  
- Client-side filtering for Items and Collections  
- Bookmarks for each card (toggleable)  
- Works on web and mobile with Expo Snack  
- Full screen scrollable (no sticky headers)  

# Assumptions
- Data is mocked in **SavedScreen.tsx**  
- Used React Native **ScrollView** and **flexWrap** for grid layout  
- SubTabs height is fixed to avoid UI jumpiness  
- Project made for assignment/demo purposes only  
- Expo SDK 53 is used for compatibility  

# Components
- **CategoryTabs.tsx** → Main tabs for Collections / Outfits / Items  
- **SubTabs.tsx** → Horizontal scrollable chips with active state  
- **CollectionCard.tsx** → Displays a collection or outfit card  
- **ItemCard.tsx** → Displays individual item card with image, type tag, and bookmark  
- **SavedScreen.tsx** → Combines tabs, subtabs, and cards into scrollable screen  

# App Structure
- **/src**
  - **/components**
    - CategoryTabs.tsx  
    - SubTabs.tsx  
    - CollectionCard.tsx  
    - ItemCard.tsx  
    - types.ts  
  - **/screens**
    - SavedScreen.tsx  
- **App.tsx** → Entry point
