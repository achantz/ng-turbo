import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "board",
  },
  {
    path: "home",
    loadComponent: () => import("../routes/home/home").then((c) => c.Home),
  },
  {
    path: "board",
    loadComponent: () => import("../routes/board/board").then((c) => c.Board),
  },
];
