import { db } from "./config";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export const addAdmission = async (data, userId) => {
    try {
        const docRef = await addDoc(collection(db, "admissions"), {
            ...data,
            userId,
            createdAt: serverTimestamp(),
            status: 'pending' // Initial status
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

export const addMedicalAdmission = async (data, userId) => {
    try {
        const docRef = await addDoc(collection(db, "medical_admissions"), {
            ...data,
            userId,
            createdAt: serverTimestamp(),
            status: 'pending'
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

export const addTutorRequest = async (data, userId) => {
    try {
        const docRef = await addDoc(collection(db, "tutor_requests"), {
            ...data,
            userId,
            createdAt: serverTimestamp(),
            status: 'pending'
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};
