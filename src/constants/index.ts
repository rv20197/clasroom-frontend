export * from "./subjects";
export const DEPARTMENTS: string[] = ["CS", "Math", "English"];

export const DEPARTMENTS_OPTIONS = DEPARTMENTS.map((dept: string) => {
    return {
        id: Math.random().toString(36).substring(2, 10),
        value: dept.toLowerCase(),
        label: dept,
    };
});

export const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;