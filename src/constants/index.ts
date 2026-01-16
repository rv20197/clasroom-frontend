import { GraduationCap, School } from "lucide-react";
import { z } from "zod";

const envSchema = z.object({
    VITE_CLOUDINARY_UPLOAD_URL: z.string().url(),
    VITE_CLOUDINARY_CLOUD_NAME: z.string().min(1),
    VITE_BACKEND_BASE_URL: z.string().url(),
    VITE_ACCESS_TOKEN_KEY: z.string().min(1),
    VITE_REFRESH_TOKEN_KEY: z.string().min(1),
    VITE_CLOUDINARY_UPLOAD_PRESET: z.string().min(1),
});

const env = envSchema.parse(import.meta.env);

export const USER_ROLES = {
    STUDENT: "student",
    TEACHER: "teacher",
    ADMIN: "admin",
};

export const ROLE_OPTIONS = [
    {
        value: USER_ROLES.STUDENT,
        label: "Student",
        icon: GraduationCap,
    },
    {
        value: USER_ROLES.TEACHER,
        label: "Teacher",
        icon: School,
    },
];

export const DEPARTMENTS = [
    "Computer Science",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "History",
    "Geography",
    "Economics",
    "Business Administration",
    "Engineering",
    "Psychology",
    "Sociology",
    "Political Science",
    "Philosophy",
    "Education",
    "Fine Arts",
    "Music",
    "Physical Education",
    "Law",
] as const;

export const DEPARTMENT_OPTIONS = DEPARTMENTS.map((dept) => ({
    id: Math.random().toString(36).substring(2, 10),
    value: dept,
    label: dept,
}));

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
export const ALLOWED_IMAGE_FORMATS = ['png', 'jpg', 'jpeg', 'webp'];

export const CLOUDINARY_CONFIG = {
    cloudName: env.VITE_CLOUDINARY_CLOUD_NAME,
    uploadPreset: env.VITE_CLOUDINARY_UPLOAD_PRESET,
    folder: 'uploads',
    maxFilesize: MAX_FILE_SIZE, // Cloudinary uses maxFilesize (lowercase s is common but widget docs often use maxFilesize or maxFileSize depending on version, looking at previous code it was maxFilesize)
    clientAllowedFormats: ALLOWED_IMAGE_FORMATS,
};

export const CLOUDINARY_UPLOAD_URL = env.VITE_CLOUDINARY_UPLOAD_URL;
export const CLOUDINARY_CLOUD_NAME = env.VITE_CLOUDINARY_CLOUD_NAME;
export const BACKEND_BASE_URL = env.VITE_BACKEND_BASE_URL;

export const ACCESS_TOKEN_KEY = env.VITE_ACCESS_TOKEN_KEY;
export const REFRESH_TOKEN_KEY = env.VITE_REFRESH_TOKEN_KEY;

export const REFRESH_TOKEN_URL = `${BACKEND_BASE_URL}/refresh-token`;

export const CLOUDINARY_UPLOAD_PRESET = env.VITE_CLOUDINARY_UPLOAD_PRESET;