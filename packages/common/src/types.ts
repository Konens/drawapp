import { z } from "zod";

export const CreateUserSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(50, "Username must be at most 50 characters"),
    password: z.string().min(1, "Password is required"),
    name: z.string().min(1, "Name is required")
})

export const SigninSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(50, "Username must be at most 50 characters"),
    password: z.string().min(1, "Password is required"),
})

export const CreateRoomSchema = z.object({
    name: z.string().min(2, "Room name must be at least 2 characters").max(50, "Room name must be at most 50 characters"),
})

