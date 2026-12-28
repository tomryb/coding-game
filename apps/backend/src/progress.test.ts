import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  lesson: { findUnique: vi.fn() },
  childProfile: { findUnique: vi.fn() },
  progress: { upsert: vi.fn() },
}));

vi.mock("@prisma/client", () => ({
  PrismaClient: class {
    constructor() {
      Object.assign(this, prismaMock);
    }
  },
}));

const { app } = await import("./index.js");

const validBody = { completed: true, attempts: 1, stars: 3 };

describe("PUT /api/progress/:childId/:lessonSlug", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    prismaMock.lesson.findUnique.mockResolvedValue({ id: "lesson-1" });
    prismaMock.childProfile.findUnique.mockResolvedValue({ id: "child-1" });
  });

  it("returns 404 for an unknown profile instead of a server error", async () => {
    prismaMock.childProfile.findUnique.mockResolvedValue(null);
    const response = await request(app).put("/api/progress/missing/sequence").send(validBody);
    expect(response.status).toBe(404);
    expect(response.body.error).toBe("Nie znaleziono profilu.");
    expect(prismaMock.progress.upsert).not.toHaveBeenCalled();
  });

  it("returns 404 for an unknown lesson", async () => {
    prismaMock.lesson.findUnique.mockResolvedValue(null);
    const response = await request(app).put("/api/progress/child-1/missing").send(validBody);
    expect(response.status).toBe(404);
    expect(response.body.error).toBe("Nie znaleziono lekcji.");
  });

  it("rejects out-of-range progress values", async () => {
    const response = await request(app)
      .put("/api/progress/child-1/sequence")
      .send({ ...validBody, stars: 5 });
    expect(response.status).toBe(400);
  });

  it("saves valid progress", async () => {
    prismaMock.progress.upsert.mockResolvedValue({ id: "progress-1", ...validBody });
    const response = await request(app).put("/api/progress/child-1/sequence").send(validBody);
    expect(response.status).toBe(200);
    expect(prismaMock.progress.upsert).toHaveBeenCalledOnce();
  });
});
