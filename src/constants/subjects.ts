import {Subject} from "../types";

export const mockSubjects: Subject[] = [
    {
        id: 1,
        name: "Introduction to Computer Science",
        code: "CS101",
        description: "Fundamental concepts of computer science and programming.",
        department: "CS",
        createdAt: new Date().toISOString()
    },
    {
        id: 2,
        name: "Calculus I",
        code: "MATH101",
        description: "Differential and integral calculus of functions of one variable.",
        department: "Math",
        createdAt: new Date().toISOString()
    },
    {
        id: 3,
        name: "English Composition",
        code: "ENG101",
        description: "Instruction and practice in writing expository and persuasive essays.",
        department: "English",
        createdAt: new Date().toISOString()
    }
];
