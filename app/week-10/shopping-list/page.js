"use client";

import { useState, useEffect } from "react";
import NewItem from "./new-item";
import ItemList from "./item-list";
import MealIdeas from "./meal-ideas";
import { useUserAuth } from "../_utils/auth-context";
import { getItems, addItem } from "../_services/shopping-list-service";

export default function Page() {
    const [items, setItems] = useState([]);
    const [selectedItemName, setSelectedItemName] = useState("");
    const { user } = useUserAuth();
    
    useEffect(() => {
        const loadItems = async () => {
            if (user) {
                const userItems = await getItems(user.uid);
                setItems(userItems);
            }
        };
        loadItems();
    }, [user]);

    const handleAddItem = async (newItem) => {
        if (!user) return;
        const id = await addItem(user.uid, newItem);
        setItems([...items, {...newItem, id }]);
    };

    const handleItemSelect = (item) => {
        let cleanedName = item.name.split(",")[0];
        cleanedName = cleanedName.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF])/g, '').trim();
        setSelectedItemName(cleanedName);
    };

    if (!user) {
        return (
            <div>
                <p>Please log in to view your shopping list.</p>
            </div>
        );
    }

    return (
        <main className="p-8">
            <h1 className="text-4xl font-bold mb-6">Shopping List + Meal Ideas</h1>
            <div className="flex gap-8">

                <div className="flex-1">
                    <NewItem onAddItem={handleAddItem} />
                    <ItemList items={items} onItemSelect={handleItemSelect} />
                </div>

                <div className="flex-1">
                    {selectedItemName && <MealIdeas ingredient={selectedItemName} />}
                    {!selectedItemName && <p>Choose an item to see ideas.</p>}
                </div>
                
            </div>
        </main>
    );
}
