import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";

import { db } from "../firebase.config";

import { CreateTaskForm, Task, UpdateTaskForm } from "@/types/task.types";

import { TaskStatus } from "@/constants/task.constants";

// ==================================================
// Add Task
// ==================================================

export const addTask = async (
  data: CreateTaskForm,
  currentUser: {
    id: string;
    name: string;
  },
) => {
  try {
    const docRef = await addDoc(collection(db, "tasks"), {
      ...data,

      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),

      history: [
        {
          action: "created",
          changedBy: currentUser.id,
          changedByName: currentUser.name,
          changedAt: Timestamp.now(),
        },
      ],
    });

    return docRef.id;
  } catch (error) {
    console.error("Error in addTask service:", error);
    throw error;
  }
};

// ==================================================
// Subscribe Tasks By Project
// ==================================================

export const subscribeTasksByProject = (
  projectId: string,
  callback: (tasks: Task[]) => void,
) => {
  const q = query(
    collection(db, "tasks"),
    where("projectId", "==", projectId),
    orderBy("createdAt", "desc"),
  );

  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Task[];

    callback(tasks);
  });
};

// ==================================================
// Update Task (Edit Task)
// ==================================================

export const updateTask = async (id: string, data: UpdateTaskForm) => {
  try {
    await updateDoc(doc(db, "tasks", id), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating task:", error);
    throw error;
  }
};

// ==================================================
// Update Task Status
// ==================================================

export const updateTaskStatus = async (
  taskId: string,
  previousStatus: TaskStatus,
  newStatus: TaskStatus,
  currentUser: {
    id: string;
    name: string;
  },
) => {
  try {
    await updateDoc(doc(db, "tasks", taskId), {
      status: newStatus,

      updatedAt: serverTimestamp(),

      completedAt: newStatus === "completed" ? Timestamp.now() : null,

      history: arrayUnion({
        action: "status_changed",
        field: "status",
        oldValue: previousStatus,
        newValue: newStatus,
        changedBy: currentUser.id,
        changedByName: currentUser.name,
        changedAt: Timestamp.now(),
      }),
    });
  } catch (error) {
    console.error("Error updating task status:", error);
    throw error;
  }
};

// ==================================================
// Delete Task
// ==================================================

export const deleteTask = async (id: string) => {
  try {
    await deleteDoc(doc(db, "tasks", id));
  } catch (error) {
    console.error("Error deleting task:", error);
    throw error;
  }
};

// ==================================================
// Get All Tasks for a functionality download all task
// ==================================================

export const getTasksByProject = async (projectId: string) => {
  const q = query(
    collection(db, "tasks"),
    where("projectId", "==", projectId),
    orderBy("createdAt", "desc"),
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Task[];
};
