import { prisma } from "@/plugins/prisma";
import { beforeEach, describe, expect, it } from "vitest";
import taskService from '@/services/task'

const userTest = {
    name: "User test",
    email: `${crypto.randomUUID()}@example.com`,
    password: "123456"
}

describe("Integration: Get a task by id", () => {

    beforeEach(async () => {
        await prisma.task.deleteMany()
        await prisma.user.deleteMany()
    })

    it("should be able to get task", async () => {

        const user = await prisma.user.create({
            data: userTest
        })

        const task = await prisma.task.create({
            data: {
                title: "Task test",
                description: "Task test description",
                user: {
                    connect: {
                        id: user.id
                    }
                }
            }
        })

        const response = await taskService.getById(task.id)
        expect(response).toHaveProperty("id")
        expect(response.id).toBe(task.id)
    })
})