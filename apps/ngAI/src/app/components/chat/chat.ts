import {
  Component,
  contentChild,
  effect,
  ElementRef,
  inject,
  signal,
} from "@angular/core";
import { ChatService } from "../../services/chat.service";
import { FormsModule } from "@angular/forms";
import { LLMMessage } from "../../types/types";
import { NewlinePipe } from "../../pipes/newline-pipe";

@Component({
  selector: "app-chat",
  imports: [FormsModule, NewlinePipe],
  providers: [ChatService],
  templateUrl: "./chat.html",
  styleUrl: "./chat.css",
})
export class Chat {
  private readonly chatService: ChatService = inject(ChatService);
  promptMessage = signal<string>("");
  loading = signal<boolean>(false);
  responses = signal<LLMMessage[]>([]);
  container = contentChild<ElementRef<HTMLDivElement>>("container");

  constructor() {
    effect(() => {
      //console.log(this.promptMessage());
    });
  }

  handleSendMessage() {
    const prompt = this.promptMessage();
    this.loading.set(true);

    this.responses.update((e) => [
      ...e,
      { role: "user", id: crypto.randomUUID(), content: prompt.trim() },
    ]);

    this.chatService.sendMessage(prompt).subscribe((data) => {
      this.responses.update((e) => [
        ...e,
        { role: data.role, id: data.id, content: data.content.trim() },
      ]);
      this.loading.set(false);
    });

    this.promptMessage.set("");
  }
}
