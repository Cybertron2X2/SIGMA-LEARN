import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "XXX",
  authDomain: "XXX",
  projectId: "XXX",
  storageBucket: "XXX",
  messagingSenderId: "XXX",
  appId: "XXX"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// LESSONS
async function getAllLessons() {
  const snap = await getDocs(collection(db, "lessons"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// QUIZ BY LESSON
async function getQuizByLesson(id) {
  const snap = await getDoc(doc(db, "quizzes", id));
  return snap.exists() ? snap.data().questions : [];
}

// WORDS
async function getWordsByLesson(id) {
  const snap = await getDoc(doc(db, "words", id));
  return snap.exists() ? snap.data().items : [];
}

// PROGRESSION SAVE
async function saveProgression(userId, lessonId, data) {
  await setDoc(doc(db, "progression", `${userId}_${lessonId}`), {
    ...data,
    updatedAt: new Date()
  });
}

export default {
  getAllLessons,
  getQuizByLesson,
  getWordsByLesson,
  saveProgression
};