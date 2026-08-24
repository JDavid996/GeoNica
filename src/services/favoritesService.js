import {
    doc,
    getDoc,
    updateDoc,
    arrayUnion,
    arrayRemove,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export const getFavorites = async (userId) => {

    const userRef = doc(db, "users", userId);

    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
        return [];
    }

    return snapshot.data().favorites || [];
};


export const addFavorite = async (userId, placeId) => {

    const userRef = doc(db, "users", userId);

    await updateDoc(userRef, {
        favorites: arrayUnion(placeId),
    });

};


export const removeFavorite = async (userId, placeId) => {

    const userRef = doc(db, "users", userId);

    await updateDoc(userRef, {
        favorites: arrayRemove(placeId),
    });

};


export const toggleFavorite = async (
    userId,
    placeId,
    isFavorite
) => {

    if (isFavorite) {

        await removeFavorite(userId, placeId);

    } else {

        await addFavorite(userId, placeId);

    }

};