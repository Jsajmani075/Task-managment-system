import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { ENV } from "../src/config/app.config.js";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash(
    ENV.SEED_USER_PASSWORD,
    10
  );

  const user = await prisma.user.upsert({
    where: {
      email: "demo@example.com"
    },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@example.com",
      password,
      isActive: true
    }
  });

  await prisma.task.createMany({
    data: [
      {
        title: "Complete machine test",
        description: "Finish the task management application",
        status: "IN_PROGRESS",
        dueDate: new Date("2026-09-05T18:00:00.000Z"),
        userId: user.id
      },
      {
        title: "Review API endpoints",
        description: "Test authentication and task management APIs",
        status: "PENDING",
        dueDate: new Date("2026-09-07T12:30:00.000Z"),
        userId: user.id
      },
      {
        title: "Fix frontend validation",
        description: "Add proper validation and error messages to task forms",
        status: "COMPLETED",
        dueDate: new Date("2026-09-10T15:00:00.000Z"),
        userId: user.id
      },
      {
        title: "Implement task search",
        description: "Add search functionality based on task title",
        status: "IN_PROGRESS",
        dueDate: new Date("2026-09-12T17:30:00.000Z"),
        userId: user.id
      },
      {
        title: "Test responsive design",
        description: "Verify the dashboard on desktop, tablet and mobile screens",
        status: "PENDING",
        dueDate: new Date("2026-09-15T10:00:00.000Z"),
        userId: user.id
      }
    ]
  });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());