import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { TEST_API_URL, TEST_TOKEN } from "../constants";
import { getMockResponse } from "./responses";

export const apiRequests: string[] = [];
export const apiFailures: string[] = [];

export const server = setupServer(
  http.all(`${TEST_API_URL}/*`, ({ request }) => {
    apiRequests.push(`${request.method} ${request.url}`);
    try {
      if (!request.url.endsWith("/auth/refresh") && request.headers.get("authorization") !== `Bearer ${TEST_TOKEN}`) {
        throw new Error("A chamada protegida não recebeu o token do bootstrap simulado.");
      }
      return new HttpResponse(JSON.stringify(getMockResponse(request.method, request.url)), {
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      // MSW converte exceções do resolver em HTTP 500; não deixar que isso passe
      // por um erro de domínio esperado e esconda uma chamada não simulada.
      apiFailures.push(String(error));
      throw error;
    }
  }),
);

server.events.on("request:unhandled", ({ request }) => {
  apiFailures.push(`Requisição não simulada: ${request.method} ${request.url}`);
});
