import { addDoc, collection, getDocs, query } from "firebase/firestore";
import { db } from "../_utils/firebase";

export async function getItems(userId) {
  if (!userId) {
    throw new Error("A signed-in user is required to load shopping list items.");
  }

  const itemsCollection = collection(db, "users", userId, "items");
  const itemsQuery = query(itemsCollection);
  const snapshot = await getDocs(itemsQuery);

  return snapshot.docs.map((itemDoc) => ({
    ...itemDoc.data(),
    id: itemDoc.id,
  }));
}

export async function addItem(userId, item) {
  if (!userId) {
    throw new Error("A signed-in user is required to add shopping list items.");
  }

  const itemsCollection = collection(db, "users", userId, "items");
  const { name, quantity, category } = item;
  const itemDoc = await addDoc(itemsCollection, { name, quantity, category });

  return itemDoc.id;
}
