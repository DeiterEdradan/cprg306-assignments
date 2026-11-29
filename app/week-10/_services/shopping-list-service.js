
import { db } from "../_utils/firebase";

import {
  collection,
  getDocs,
  addDoc,
  query
} from "firebase/firestore";

export async function getItems(userId) {

  const itemsCollection = collection(
    db,
    "users",
    userId,
    "items"
  );

  const q = query(itemsCollection);

  const querySnapshot = await getDocs(q);

const items = querySnapshot.docs.map((doc) => ({
  ...doc.data(),
  id: doc.id
}));

  return items;
}

export async function addItem(userId, item) {

  const itemsCollection = collection(
    db,
    "users",
    userId,
    "items"
  );

  const docRef = await addDoc(itemsCollection, item);

  return docRef.id;
}
