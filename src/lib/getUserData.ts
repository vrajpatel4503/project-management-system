import { doc, getDoc } from "firebase/firestore";

import { db } from "@/lib/firebase/firebase.config";
import { Employee } from "@/types/employee.types";

export const getUserData = async (
  uid: string,
): Promise<Employee | null> => {
  const docRef = doc(db, "users", uid);

  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return docSnap.data() as Employee;
};