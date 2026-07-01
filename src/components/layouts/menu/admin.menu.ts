import { ArrowDownUp, CheckSquare, Feather, House, ListChecks } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: House , label: "Dashboard" },
  { to: "/admin/habits", icon: ListChecks , label: "Genre" },
  { to: "/admin/loghabits", icon: Feather, label: "Movie" },
];

export type IMenu = typeof adminMenu[0]