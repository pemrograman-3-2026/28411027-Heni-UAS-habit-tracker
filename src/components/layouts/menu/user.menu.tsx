import { Home } from "lucide-react";

export const userMenu = [
    { to: "/user", icon: Home, label: "Dashboard" }
];

export type IMenu = typeof userMenu[0]