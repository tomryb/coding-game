import { PrismaClient } from "@prisma/client";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { z } from "zod";

export const app = express();
const port = Number(process.env.BACKEND_PORT ?? 3001);
const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:3000";
const prisma = new PrismaClient();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: frontendUrl }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.get("/api/profiles", async (_request, response, next) => {
  try {
    response.json(await prisma.childProfile.findMany({ orderBy: { createdAt: "asc" } }));
  } catch (error) {
    next(error);
  }
});

const profileSchema = z.object({
  name: z.string().trim().min(1).max(30),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/)
    .optional(),
});

app.post("/api/profiles", async (request, response, next) => {
  try {
    const input = profileSchema.parse(request.body);
    response.status(201).json(await prisma.childProfile.create({ data: input }));
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Nieprawidłowe dane profilu.", issues: error.issues });
      return;
    }
    next(error);
  }
});

app.get("/api/lessons", async (_request, response, next) => {
  try {
    response.json(await prisma.lesson.findMany({ orderBy: { order: "asc" } }));
  } catch (error) {
    next(error);
  }
});

app.get("/api/progress/:childId", async (request, response, next) => {
  try {
    response.json(
      await prisma.progress.findMany({
        where: { childId: request.params.childId },
        include: { lesson: true },
      }),
    );
  } catch (error) {
    next(error);
  }
});

const progressSchema = z.object({
  completed: z.boolean(),
  attempts: z.number().int().min(0).max(100),
  stars: z.number().int().min(0).max(3),
});

app.put("/api/progress/:childId/:lessonSlug", async (request, response, next) => {
  try {
    const input = progressSchema.parse(request.body);
    const [lesson, child] = await Promise.all([
      prisma.lesson.findUnique({ where: { slug: request.params.lessonSlug } }),
      prisma.childProfile.findUnique({ where: { id: request.params.childId } }),
    ]);
    if (!lesson) {
      response.status(404).json({ error: "Nie znaleziono lekcji." });
      return;
    }
    if (!child) {
      response.status(404).json({ error: "Nie znaleziono profilu." });
      return;
    }

    response.json(
      await prisma.progress.upsert({
        where: {
          childId_lessonId: { childId: request.params.childId, lessonId: lesson.id },
        },
        update: input,
        create: { ...input, childId: request.params.childId, lessonId: lesson.id },
      }),
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      response.status(400).json({ error: "Nieprawidłowe dane postępu.", issues: error.issues });
      return;
    }
    next(error);
  }
});

// Błędy parsowania body (np. niepoprawny JSON) niosą status 4xx i nie są awarią serwera.
function clientErrorStatus(error: unknown): number | undefined {
  const status = (error as { status?: unknown } | null)?.status;
  return typeof status === "number" && status >= 400 && status < 500 ? status : undefined;
}

app.use(
  (
    error: unknown,
    _request: express.Request,
    response: express.Response,
    _next: express.NextFunction,
  ) => {
    void _next;
    const status = clientErrorStatus(error);
    if (status) {
      response.status(status).json({ error: "Nieprawidłowe żądanie." });
      return;
    }
    console.error(error);
    response.status(500).json({ error: "Wystąpił wewnętrzny błąd serwera." });
  },
);

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`Backend listening on http://localhost:${port}`);
  });
}
