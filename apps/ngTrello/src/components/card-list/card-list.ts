import { Component, computed, effect, inject, input } from "@angular/core";
import { CardData } from "../../types/card-instance.type";
import { Card } from "../card/card";
import {
  CdkDrag,
  CdkDragDrop,
  CdkDropList,
  moveItemInArray,
  transferArrayItem,
} from "@angular/cdk/drag-drop";
import { CardService } from "../../services/card.service";
import { CardListData } from "../../types/card-list.type";

@Component({
  selector: "app-card-list",
  imports: [Card, CdkDropList, CdkDrag],
  templateUrl: "./card-list.html",
  styleUrl: "./card-list.css",
})
export class CardList {
  private readonly cardService = inject(CardService);
  cardList = input.required<CardListData>();
  connectedTo = input.required<string[]>();
  totalPoints = computed(() => {
    return this.cardList()
      .cards.map((s) => s.points)
      .reduce((a, b) => (a ?? 0) + (b ?? 0), 0);
  });

  constructor() {
    effect(() => {
      const list = this.cardList();
      console.log("Component Input cardListChanged: ", this.cardList());
      console.log("Recalculating totals...");
    });
  }

  drop(event: CdkDragDrop<CardData[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }

    // maintain service
    this.cardService.reorderCard(
      event.previousContainer.id,
      event.previousContainer.data,
      event.container.id,
      event.container.data,
    );
  }
}
