import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./index.js";

describe("API", () => {
  it("returns backend health", async () => {
    const response = await request(app).get("/api/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("rejects an empty profile name", async () => {
    const response = await request(app).post("/api/profiles").send({ name: " " });
    expect(response.status).toBe(400);
    expect(response.body.error).toBe("Nieprawidłowe dane profilu.");
  });
});
