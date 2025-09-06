import { inject, Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { LLMMessage, LLMRequest, LLMResponse } from "../types/types";
import { map } from "rxjs";

@Injectable()
export class ChatService {
  private readonly BASE_URL =
    "http://localhost:12434/engines/v1/chat/completions";
  private readonly MODEL = "ai/smollm2";
  private readonly API_KEY = "docker";

  private readonly http = inject(HttpClient);

  sendMessage(prompt: string) {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.API_KEY}`,
    });

    const body: LLMRequest = {
      model: this.MODEL,
      messages: [{ role: "user", content: prompt }],
    };

    return this.http.post<LLMResponse>(this.BASE_URL, body, { headers }).pipe(
      map((response) => {
        const [choice] = response.choices;
        return {
          content: choice.message.content.trim(),
          role: choice.message.role,
          id: crypto.randomUUID(),
        } as LLMMessage;
      }),
    );
  }
}
