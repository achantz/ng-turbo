import { Component, computed, inject, viewChild } from "@angular/core";
import { CardList } from "../../components/card-list/card-list";
import { CardService } from "../../services/card.service";

@Component({
  selector: "app-board",
  imports: [CardList],
  templateUrl: "./board.html",
  styleUrl: "./board.css",
})
export class Board {
  private readonly cardService = inject(CardService);
  private readonly el = viewChild<HTMLDivElement>("container");
  cardList = this.cardService.cardLists;
  connectedTo = computed(() => {
    return this.cardService.cardLists().map((c) => c.id);
  });

  startDrag(e: MouseEvent, flag: boolean, el: HTMLDivElement) {
    console.log("mousedown");
    const container = this.el();

    if (container) {
      container.scrollLeft = e.pageX - container.offsetLeft;
    }
  }

  endDrag(e: MouseEvent) {
    console.log("mouseup");
  }
}
