import { Component } from "@angular/core";
import { Chat } from "../../components/chat/chat";

@Component({
  selector: "app-home-page",
  imports: [Chat],
  templateUrl: "./home-page.html",
  styleUrl: "./home-page.css",
})
export class HomePage {}
