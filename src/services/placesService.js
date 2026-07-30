import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

export async function getPlaces() {
  try {
    const snapshot = await getDocs(collection(db, "places"));

    const places = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return places;
  } catch (error) {
    console.log(error);
    throw error;
  }
}