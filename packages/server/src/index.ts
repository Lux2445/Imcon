import "dotenv/config"
import Fastify, { FastifyRequest } from "fastify"
import jwt, { FastifyJwtVerifyOptions } from "@fastify/jwt"
import cors from "@fastify/cors"
import websocket from "@fastify/websocket"
import rateLimit from "@fastify/rate-limit"
import {
  PrismaClient,
  OrderStatus,
  ChatType,
  TransType,
  AppStatus,
  NotifType,
  OrderType,
  PaymentType,
} from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"
import nodemailer from "nodemailer"

const fastify = Fastify({ logger: { level: "info" } })
const pg = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter: pg })
prisma
  .$connect()
  .then(() => console.log("✅ Prisma подключён!"))
  .catch(console.error)
const JWT_SECRET = process.env.JWT_SECRET || "secure_pass123"
const JWT_EXPIRES_IN = "15m"
const REFRESH_EXPIRES_IN = "7d"
declare module "fastify" {
  interface FastifyRequest {
    decodedUser?: { id: string; roles: ("USER" | "EMPLOYER" | "ADMIN")[] }
  }
  interface FastifyJwtPayload {
    id: string
    roles: ("USER" | "EMPLOYER" | "ADMIN")[]
    aud?: string
  }
}
const adminCheck = async (request: FastifyRequest, reply: any) => {
  if (!request.decodedUser?.roles.includes("ADMIN")) {
    return reply.code(403).send({ error: "Требуется роль ADMIN" })
  }
}
fastify.addHook("preHandler", async (request, reply) => {
  if (
    request.url === "/auth/register" ||
    request.url === "/auth/login" ||
    request.url === "/auth/refresh" ||
    request.url === "/auth/forgot-password" ||
    request.url === "/auth/reset-password" ||
    request.url.startsWith("/public")
  ) {
    return
  }
  try {
    await request.jwtVerify({
      decode: { complete: false },
      verify: { allowedAud: "access", allowedAlg: ["HS256"] },
    } as FastifyJwtVerifyOptions)
    const payload = request.user as
      | { id: string; roles: ("USER" | "EMPLOYER" | "ADMIN")[] }
      | undefined
    if (!payload) return reply.code(401).send({ error: "Не авторизован" })
    request.decodedUser = payload
    const protectedRoutes = [
      "/profile",
      "/orders",
      "/orders/:id",
      "/chats",
      "/chats/:id",
      "/chats/:id/messages",
      "/posts",
      "/posts/:id",
      "/posts/:id/like",
      "/posts/:postId/comments",
      "/finance",
      "/transactions",
      "/finance-goals",
      "/finance-goals/:id",
      "/challenges",
      "/challenges/:id/progress",
      "/xp-history",
      "/achievements",
      "/notifications",
      "/notifications/:id",
      "/applications",
      "/applications/:id",
      "/ml/match",
      "/ml/fraud",
      "/ws/chats/:id",
      "/admin/users",
      "/admin/logs",
      "/admin/users/:id/block",
      "/admin/posts/:id/hide",
      "/admin/users/:id/xp",
    ]
    const urlWithoutParams = request.url.split("?")[0]
    const isProtected = !protectedRoutes.some((route) => {
      const escapedRoute = route.replace(/\/:(\w+)/g, "/([^/]+)")
      const regex = new RegExp(`^${escapedRoute}$`)
      return regex.test(urlWithoutParams)
    })
    const params = request.params as { id?: string } | undefined
    if (
      isProtected &&
      params?.id &&
      params.id !== payload.id &&
      !payload.roles.includes("ADMIN")
    ) {
      return reply.code(403).send({ error: "Доступ запрещён" })
    }
    const user = await prisma.user.findUnique({
      where: { id: payload.id },
      select: { isBlocked: true },
    })
    if (user?.isBlocked)
      return reply.code(403).send({ error: "Аккаунт заблокирован" })
    const fullUser = await prisma.user.findUnique({ where: { id: payload.id } })
    if (fullUser?.deletedAt)
      return reply.code(410).send({ error: "Аккаунт удалён" })
  } catch (err) {
    return reply.code(401).send({ error: "Не авторизован" })
  }
})
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error)
  if (error instanceof Error) {
    console.error("Детали ошибки:", error.message, error.stack)
    return reply.code(500).send({ error: "Внутренняя ошибка сервера" })
  }
  return reply.code(500).send({ error: "Неизвестная ошибка" })
})
await fastify.register(rateLimit, { max: 100, timeWindow: "1 minute" })
await fastify.register(jwt, { secret: JWT_SECRET })
await fastify.register(cors, {
  origin: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",") : "*",
})
await fastify.register(websocket)
fastify.post<{
  Body: { email: string; password: string; name?: string; gender?: string }
}>("/auth/register", async (request, reply) => {
  const { email, password, name, gender } = request.body
  const hashedPassword = await bcrypt.hash(password, 10)
  try {
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        gender,
        roles: JSON.stringify(["USER"]),
      },
    })
    await prisma.auditLog.create({
      data: { action: "USER_REGISTERED", resource: `User:${user.id}` },
    })
    return { message: "Пользователь создан", userId: user.id }
  } catch (err) {
    return reply.code(400).send({ error: "Email уже существует" })
  }
})
fastify.post<{ Body: { email: string; password: string } }>(
  "/auth/login",
  async (request, reply) => {
    const { email, password } = request.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (
      !user ||
      !(await bcrypt.compare(password, user.password)) ||
      user.deletedAt ||
      user.isBlocked
    ) {
      return reply.code(401).send({ error: "Неверные данные" })
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    })
    const roles =
      typeof user.roles === "string" ? JSON.parse(user.roles) : user.roles
    const accessToken = fastify.jwt.sign(
      { id: user.id, roles, aud: "access" },
      { expiresIn: JWT_EXPIRES_IN },
    )
    const refreshToken = fastify.jwt.sign(
      { id: user.id, aud: "refresh" },
      { expiresIn: REFRESH_EXPIRES_IN },
    )
    await prisma.user.update({ where: { id: user.id }, data: { refreshToken } })
    return {
      accessToken,
      refreshToken,
      user: { id: user.id, email: user.email, roles, name: user.name },
    }
  },
)
fastify.post<{ Body: { refreshToken: string } }>(
  "/auth/refresh",
  async (request, reply) => {
    const { refreshToken } = request.body
    if (!refreshToken) {
      return reply.code(400).send({ error: "Refresh token required" })
    }
    try {
      const decoded = fastify.jwt.verify(refreshToken, {
        allowedAud: "refresh",
        algorithms: ["HS256"],
      }) as { id: string }
      const user = await prisma.user.findUnique({ where: { id: decoded.id } })
      if (!user || user.refreshToken !== refreshToken) {
        return reply.code(401).send({ error: "Invalid refresh" })
      }
      if (user.isBlocked) {
        return reply.code(403).send({ error: "Аккаунт заблокирован" })
      }
      if (user.deletedAt) {
        return reply.code(410).send({ error: "Аккаунт удалён" })
      }
      const roles =
        typeof user.roles === "string" ? JSON.parse(user.roles) : user.roles
      const newAccess = fastify.jwt.sign(
        { id: user.id, roles, aud: "access" },
        { expiresIn: JWT_EXPIRES_IN },
      )
      return { accessToken: newAccess }
    } catch (err) {
      console.error("Refresh verify error:", err)
      return reply.code(401).send({ error: "Не авторизован" })
    }
  },
)
fastify.post("/auth/logout", async (request, reply) => {
  if (!request.decodedUser) {
    return reply.code(401).send({ error: "Не авторизован" })
  }
  const { id } = request.decodedUser
  await prisma.user.update({ where: { id }, data: { refreshToken: null } })
  return { message: "Выход выполнен" }
})
fastify.post<{ Body: { oldPassword: string; newPassword: string } }>(
  "/auth/change-password",
  async (request, reply) => {
    const { id } = request.decodedUser!
    const { oldPassword, newPassword } = request.body
    const user = await prisma.user.findUnique({ where: { id } })
    if (!user || !(await bcrypt.compare(oldPassword, user.password))) {
      return reply.code(400).send({ error: "Неверный старый пароль" })
    }
    const hashed = await bcrypt.hash(newPassword, 10)
    await prisma.user.update({ where: { id }, data: { password: hashed } })
    return { message: "Пароль изменён" }
  },
)
fastify.post<{ Body: { email: string } }>(
  "/auth/forgot-password",
  async (request) => {
    const { email } = request.body
    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) return { message: "Ссылка отправлена" }
    const resetToken = fastify.jwt.sign(
      { id: user.id, aud: "reset" },
      { expiresIn: "1h" },
    )
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
    await transporter.sendMail({
      to: email,
      subject: "Сброс пароля",
      html: `<a href="${process.env.FRONTEND_URL}/reset?token=${resetToken}">Сбросить</a>`,
    })
    return { message: "Ссылка отправлена" }
  },
)
fastify.post<{ Body: { token: string; newPassword: string } }>(
  "/auth/reset-password",
  async (request, reply) => {
    const { token, newPassword } = request.body
    try {
      await request.jwtVerify({
        decode: { complete: false },
        verify: { allowedAud: "reset", allowedAlg: ["HS256"] },
      } as FastifyJwtVerifyOptions)
      const decoded = request.user as { id: string }
      const hashed = await bcrypt.hash(newPassword, 10)
      await prisma.user.update({
        where: { id: decoded.id },
        data: { password: hashed },
      })
      return { message: "Пароль сброшен" }
    } catch (err) {
      return reply.code(400).send({ error: "Неверный токен" })
    }
  },
)
fastify.post<{ Params: { id: string }; Body: { isBlocked: boolean } }>(
  "/admin/users/:id/block",
  { preHandler: adminCheck },
  async (request) => {
    const { id } = request.params
    const { isBlocked } = request.body
    const user = await prisma.user.update({
      where: { id },
      data: { isBlocked },
    })
    await prisma.auditLog.create({
      data: {
        userId: request.decodedUser!.id,
        action: `USER_BLOCKED:${isBlocked}`,
        resource: `User:${id}`,
      },
    })
    return user
  },
)
fastify.get<{ Params: { id?: string } }>("/profile/:id?", async (request) => {
  const { id: paramId } = request.params as { id?: string }
  const userId = paramId || request.decodedUser!.id
  const user = await prisma.user.findUnique({
    where: { id: userId, deletedAt: null },
    select: {
      id: true,
      name: true,
      email: true,
      gender: true,
      roles: true,
      status: true,
      workingHours: true,
      rating: true,
      xp: true,
      level: true,
      createdAt: true,
      avatarUrl: true,
      ...(paramId ? { email: false } : {}),
    },
  })
  if (!user) throw new Error("Пользователь не найден")
  return user
})
fastify.put("/profile", async (request) => {
  const { id } = request.decodedUser!
  const data = request.body as Partial<{
    name: string
    gender: string
    workingHours: any
    avatarUrl: string
  }>
  const user = await prisma.user.update({ where: { id }, data })
  return user
})
fastify.get("/orders", async (request) => {
  const { roles } = request.decodedUser!
  const where = roles.includes("ADMIN")
    ? {}
    : {
        status: { in: [OrderStatus.OPEN, OrderStatus.DRAFT] },
        employerId: request.decodedUser!.id,
      }
  return await prisma.order.findMany({
    where: { ...where, deletedAt: null },
    include: {
      applications: true,
      employer: { select: { name: true, rating: true } },
    },
  })
})
fastify.post<{
  Body: {
    title: string
    description: string
    difficulty: number
    expectedTime: number
    type: OrderType
    tags: string[]
    paymentType: PaymentType
    paymentAmount: number
  }
}>("/orders", async (request, reply) => {
  const { id: userId } = request.decodedUser!
  if (
    !request.decodedUser!.roles.includes("EMPLOYER") &&
    !request.decodedUser!.roles.includes("ADMIN")
  ) {
    return reply.code(403).send({ error: "Только EMPLOYER/ADMIN" })
  }
  const data = {
    ...request.body,
    employerId: userId,
    status: OrderStatus.DRAFT,
    tags: JSON.stringify(request.body.tags),
  }
  const order = await prisma.order.create({
    data,
    include: { applications: true },
  })
  await prisma.auditLog.create({
    data: { userId, action: "ORDER_CREATED", resource: `Order:${order.id}` },
  })
  return order
})
fastify.put<{
  Params: { id: string }
  Body: Partial<{
    title: string
    status: OrderStatus
    type: OrderType
    tags: string[]
    paymentType: PaymentType
    paymentAmount: number
  }>
}>("/orders/:id", async (request, reply) => {
  const { id } = request.params
  const order = await prisma.order.findUnique({ where: { id } })
  if (
    order?.employerId !== request.decodedUser!.id &&
    !request.decodedUser!.roles.includes("ADMIN")
  ) {
    return reply.code(403).send({ error: "Не владелец" })
  }
  const data = {
    ...request.body,
    ...(request.body.tags ? { tags: JSON.stringify(request.body.tags) } : {}),
  }
  return await prisma.order.update({ where: { id }, data })
})
fastify.delete<{ Params: { id: string } }>("/orders/:id", async (request) => {
  const { id } = request.params
  await prisma.order.update({ where: { id }, data: { deletedAt: new Date() } })
  return { message: "Удалён" }
})
fastify.post<{ Body: { orderId: string } }>(
  "/applications",
  async (request, reply) => {
    const { id: userId } = request.decodedUser!
    if (!request.decodedUser!.roles.includes("USER"))
      return reply.code(403).send({ error: "Только USER" })
    const { orderId } = request.body
    const app = await prisma.application.create({
      data: { orderId, userId, status: AppStatus.PENDING },
      include: { order: { include: { employer: true } } },
    })
    const chat = await prisma.chat.create({
      data: { orderId, type: ChatType.USER_EMPLOYER },
    })
    await prisma.chatParticipant.createMany({
      data: [
        { chatId: chat.id, userId: app.order.employerId },
        { chatId: chat.id, userId },
      ],
    })
    return app
  },
)
fastify.put<{
  Params: { id: string }
  Body: { status: AppStatus }
}>("/applications/:id", async (request, reply) => {
  const { id } = request.params
  const app = await prisma.application.findUnique({
    where: { id },
    include: { order: true },
  })
  if (!app) return reply.code(404).send({ error: "Заявка не найдена" })
  if (
    app.order.employerId !== request.decodedUser!.id &&
    !request.decodedUser!.roles.includes("ADMIN")
  ) {
    return reply.code(403).send({ error: "Не владелец" })
  }
  const data = { status: request.body.status }
  if (data.status === AppStatus.ACCEPTED) {
    await prisma.order.update({
      where: { id: app.orderId },
      data: { status: OrderStatus.IN_PROGRESS },
    })
    await prisma.xpHistory.create({
      data: { userId: app.userId, amount: 50, reason: "Application accepted" },
    })
    await updateUserLevel(app.userId)
    await prisma.transaction.create({
      data: {
        userId: app.userId,
        type: TransType.INCOME,
        amount: 100,
        orderId: app.orderId,
        description: "Залог",
      },
    })
  }
  return await prisma.application.update({ where: { id }, data })
})
async function updateUserLevel(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { xp: true, level: true },
  })
  if (!user) return
  const newLevel = Math.floor(user.xp / 100) + 1
  if (newLevel > user.level) {
    await prisma.user.update({
      where: { id: userId },
      data: { level: newLevel },
    })
    await prisma.notification.create({
      data: {
        userId,
        title: "Новый уровень!",
        content: `Уровень ${newLevel}`,
        type: NotifType.LEVEL,
      },
    })
    const ach = await prisma.achievement.findFirst({
      where: { requiredXp: { lte: user.xp } },
    })
    if (
      ach &&
      !(await prisma.achievementUnlock.findUnique({
        where: { userId_achievementId: { userId, achievementId: ach.id } },
      }))
    ) {
      await prisma.achievementUnlock.create({
        data: { userId, achievementId: ach.id },
      })
    }
  }
}
fastify.get("/chats", async (request) => {
  const { id: userId } = request.decodedUser!
  return await prisma.chat.findMany({
    where: { participants: { some: { userId } } },
    include: {
      participants: true,
      messages: {
        take: 20,
        orderBy: { sentAt: "desc" },
        include: { sender: { select: { name: true } } },
      },
    },
  })
})
fastify.post<{
  Body: {
    type: ChatType
    orderId?: string
    participantIds: string[]
  }
}>("/chats", async (request, reply) => {
  const { id: creatorId } = request.decodedUser!
  const { type, orderId, participantIds } = request.body
  if (participantIds.includes(creatorId)) {
    return reply.code(400).send({ error: "Создатель не может быть участником" })
  }
  if (participantIds.length === 0) {
    return reply.code(400).send({ error: "Требуется хотя бы один участник" })
  }
  for (const userId of participantIds) {
    const userExists = await prisma.user.findUnique({ where: { id: userId } })
    if (!userExists) {
      return reply
        .code(404)
        .send({ error: `Пользователь с ID ${userId} не найден` })
    }
  }
  if (type === ChatType.USER_EMPLOYER) {
    if (!orderId) {
      return reply
        .code(400)
        .send({ error: "orderId обязателен для чатов USER_EMPLOYER" })
    }
    const order = await prisma.order.findUnique({ where: { id: orderId } })
    if (!order) {
      return reply.code(404).send({ error: "Заказ не найден" })
    }
  }
  try {
    const chat = await prisma.chat.create({
      data: {
        type,
        orderId: orderId || null,
      },
    })
    await prisma.chatParticipant.create({
      data: {
        chatId: chat.id,
        userId: creatorId,
      },
    })
    await prisma.chatParticipant.createMany({
      data: participantIds.map((userId) => ({
        chatId: chat.id,
        userId,
      })),
      skipDuplicates: true,
    })
    const fullChat = await prisma.chat.findUnique({
      where: { id: chat.id },
      include: {
        participants: {
          include: {
            user: {
              select: { id: true, name: true },
            },
          },
        },
        messages: { take: 0 },
      },
    })
    await prisma.notification.createMany({
      data: participantIds.map((userId) => ({
        userId,
        title: "Приглашение в чат",
        content: `Вы добавлены в чат: ${type}`,
        type: NotifType.CHAT,
      })),
    })
    return fullChat
  } catch (err) {
    console.error("Ошибка создания чата:", err)
    if (
      err instanceof Error &&
      err.message.includes("Unique constraint failed")
    ) {
      return reply
        .code(409)
        .send({ error: "Чат с этими участниками уже существует" })
    }
    return reply.code(500).send({ error: "Не удалось создать чат" })
  }
})
fastify.get<{ Params: { id: string } }>(
  "/chats/:id/messages",
  async (request) => {
    const { id } = request.params
    return await prisma.message.findMany({
      where: { chatId: id },
      orderBy: { sentAt: "asc" },
      include: { sender: { select: { name: true } } },
    })
  },
)
fastify.post<{ Params: { id: string }; Body: { content: string } }>(
  "/chats/:id/messages",
  async (request) => {
    const { id: chatId } = request.params
    const { id: userId } = request.decodedUser!
    const { content } = request.body
    const msg = await prisma.message.create({
      data: {
        chatId,
        senderId: userId,
        content,
      },
      include: { sender: { select: { name: true } } },
    })
    await prisma.chatParticipant.updateMany({
      where: { chatId, userId: { not: userId } },
      data: { lastRead: new Date() },
    })
    const participants = await prisma.chatParticipant.findMany({
      where: { chatId },
      select: { userId: true },
    })
    await prisma.notification.createMany({
      data: participants
        .filter((p: any) => p.userId !== userId)
        .map((p: any) => ({
          userId: p.userId,
          title: "Новое сообщение",
          content,
          type: NotifType.CHAT,
        })),
    })
    return msg
  },
)
fastify.register(async (fastify) => {
  fastify.get<{ Params: { id: string } }>(
    "/ws/chats/:id",
    { websocket: true },
    (connection, req) => {
      const { id: chatId } = req.params as any
      connection.on("message", async (message: any) => {
        const data = JSON.parse(message.toString())
        if (data.type === "send") {
          const newMsg = await prisma.message.create({
            data: {
              chatId,
              senderId: data.userId,
              content: data.content,
            },
            include: { sender: { select: { name: true } } },
          })
          fastify.websocketServer?.clients.forEach((client: any) => {
            if (client.readyState === 1) client.send(JSON.stringify(newMsg))
          })
        }
      })
    },
  )
})
fastify.get("/finance", async (request) => {
  const { id: userId } = request.decodedUser!
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const [totalIncome, totalExpense, weeklyIncome, weeklyExpense] =
    await Promise.all([
      prisma.transaction.aggregate({
        where: { userId, type: TransType.INCOME },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: { userId, type: TransType.EXPENSE },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: {
          userId,
          type: TransType.INCOME,
          createdAt: { gte: sevenDaysAgo },
        },
        _sum: { amount: true },
      }),
      prisma.transaction.aggregate({
        where: {
          userId,
          type: TransType.EXPENSE,
          createdAt: { gte: sevenDaysAgo },
        },
        _sum: { amount: true },
      }),
    ])
  return {
    income: totalIncome._sum?.amount || 0,
    expense: totalExpense._sum?.amount || 0,
    balance: (totalIncome._sum?.amount || 0) - (totalExpense._sum?.amount || 0),
    weeklyIncome: weeklyIncome._sum?.amount || 0,
    weeklyExpense: weeklyExpense._sum?.amount || 0,
  }
})
fastify.get("/transactions", async (request) => {
  const { id: userId } = request.decodedUser!
  return await prisma.transaction.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  })
})
fastify.put<{ Params: { id: string } }>(
  "/orders/:id/complete",
  async (request) => {
    const { id } = request.params
    const order = await prisma.order.update({
      where: { id },
      data: { status: OrderStatus.COMPLETED },
      include: { employer: true },
    })
    const app = await prisma.application.findFirst({
      where: { orderId: id, status: AppStatus.ACCEPTED },
    })
    let amount = order.paymentAmount
    if (order.paymentType === PaymentType.HOURLY) {
      amount = order.paymentAmount * order.expectedTime
    }
    if (app) {
      await prisma.transaction.create({
        data: {
          userId: app.userId,
          type: TransType.INCOME,
          amount,
          orderId: id,
          description: "Завершённый заказ",
        },
      })
      const goals = await prisma.financeGoal.findMany({
        where: { userId: app.userId, isCompleted: false },
      })
      for (const goal of goals) {
        const newAmount = goal.currentAmount + amount
        const completed = newAmount >= goal.targetAmount
        await prisma.financeGoal.update({
          where: { id: goal.id },
          data: {
            currentAmount: newAmount,
            isCompleted: completed,
            ...(completed ? { completedAt: new Date() } : {}),
          },
        })
        if (completed) {
          await prisma.notification.create({
            data: {
              userId: app.userId,
              title: "Цель достигнута!",
              content: goal.title,
              type: NotifType.GOAL,
            },
          })
          await prisma.xpHistory.create({
            data: { userId: app.userId, amount: 100, reason: "Goal completed" },
          })
          await updateUserLevel(app.userId)
        }
      }
      const progresses = await prisma.challengeProgress.findMany({
        where: { userId: app.userId },
      })
      for (const prog of progresses) {
        const userProg = JSON.parse((prog.progress as any) || "{}") as any
        userProg.orders = (userProg.orders || 0) + 1
        await prisma.challengeProgress.update({
          where: { id: prog.id },
          data: { progress: JSON.stringify(userProg) },
        })
      }
    }
    await prisma.transaction.create({
      data: {
        userId: order.employerId,
        type: TransType.EXPENSE,
        amount,
        orderId: id,
        description: "Оплата заказа",
      },
    })
    await prisma.xpHistory.createMany({
      data: [
        { userId: order.employerId, amount: 20, reason: "Order completed" },
        ...(app
          ? [{ userId: app.userId, amount: 80, reason: "Order completed" }]
          : []),
      ],
    })
    await Promise.all([
      updateUserLevel(order.employerId),
      ...(app ? [updateUserLevel(app.userId)] : []),
    ])
    try {
      await fetch(`${process.env.ML_SERVICE_URL}/fraud`, {
        method: "POST",
        body: JSON.stringify({ orderId: id, amount }),
        headers: { "Content-Type": "application/json" },
      })
    } catch (err) {
      console.error("ML fraud check failed:", err)
    }
    return order
  },
)
fastify.get("/finance-goals", async (request) => {
  const { id: userId } = request.decodedUser!
  return await prisma.financeGoal.findMany({
    where: { userId },
    include: { user: true },
  })
})
fastify.post<{
  Body: { title: string; targetAmount: number; deadline?: string }
}>("/finance-goals", async (request) => {
  const { id: userId } = request.decodedUser!
  const { deadline, ...data } = request.body
  return await prisma.financeGoal.create({
    data: {
      ...data,
      userId,
      deadline: deadline ? new Date(deadline) : undefined,
    },
    include: { user: true },
  })
})
fastify.put<{
  Params: { id: string }
  Body: Partial<{ currentAmount: number }>
}>("/finance-goals/:id", async (request) => {
  const { id } = request.params
  const goal = await prisma.financeGoal.findUnique({ where: { id } })
  if (!goal || goal.userId !== request.decodedUser!.id)
    throw new Error("Не твоя цель")
  const data = request.body
  const updated = await prisma.financeGoal.update({ where: { id }, data })
  if (updated.isCompleted && !updated.completedAt) {
    await prisma.xpHistory.create({
      data: { userId: goal.userId, amount: 50, reason: "Goal manual update" },
    })
    await updateUserLevel(goal.userId)
  }
  return updated
})
fastify.get("/challenges", async () => {
  return await prisma.challenge.findMany({
    where: { isActive: true },
    include: { progress: true },
  })
})
fastify.get<{ Params: { id: string } }>(
  "/challenges/:id/progress",
  async (request) => {
    const { id: challengeId } = request.params
    const { id: userId } = request.decodedUser!
    let progress = await prisma.challengeProgress.upsert({
      where: { userId_challengeId: { userId, challengeId } },
      update: {},
      create: { userId, challengeId, progress: JSON.stringify({}) },
    })
    if (!progress.completed) {
      const challenge = await prisma.challenge.findUnique({
        where: { id: challengeId },
      })
      if (!challenge) return progress
      const cond = JSON.parse((challenge.conditions as any) || "{}") as any
      const userProg = JSON.parse((progress.progress as any) || "{}") as any
      if (userProg.orders >= (cond.minOrders || 0)) {
        progress = await prisma.challengeProgress.update({
          where: { id: progress.id },
          data: { completed: true, completedAt: new Date() },
        })
        await prisma.xpHistory.create({
          data: {
            userId,
            amount: challenge.rewardXp,
            reason: `Challenge ${challengeId}`,
          },
        })
        await updateUserLevel(userId)
      }
    }
    return progress
  },
)
fastify.get("/xp-history", async (request) => {
  const { id: userId } = request.decodedUser!
  return await prisma.xpHistory.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  })
})
fastify.get("/achievements", async (request) => {
  const { id: userId } = request.decodedUser!
  const unlocks = await prisma.achievementUnlock.findMany({
    where: { userId },
    include: { achievement: true },
  })
  return unlocks
})
fastify.get("/posts", async () => {
  return await prisma.post.findMany({
    where: { deletedAt: null, isHidden: false },
    include: {
      user: { select: { name: true } },
      likes: true,
      comments: { include: { user: true } },
      _count: { select: { likes: true, comments: true } },
    },
    orderBy: { createdAt: "desc" },
  })
})
fastify.post<{ Body: { content: string } }>("/posts", async (request) => {
  const { id: userId } = request.decodedUser!
  const { content } = request.body
  const post = await prisma.post.create({
    data: { userId, content },
    include: { user: true },
  })
  await prisma.auditLog.create({
    data: { userId, action: "POST_CREATED", resource: `Post:${post.id}` },
  })
  return post
})
fastify.put<{ Params: { id: string }; Body: Partial<{ content: string }> }>(
  "/posts/:id",
  async (request) => {
    const { id } = request.params
    const post = await prisma.post.findUnique({ where: { id } })
    if (
      post?.userId !== request.decodedUser!.id &&
      !request.decodedUser!.roles.includes("ADMIN")
    ) {
      throw new Error("Не владелец")
    }
    return await prisma.post.update({ where: { id }, data: request.body })
  },
)
fastify.delete<{ Params: { id: string } }>("/posts/:id", async (request) => {
  const { id } = request.params
  await prisma.post.update({ where: { id }, data: { deletedAt: new Date() } })
  return { message: "Удалён" }
})
fastify.post<{ Params: { id: string } }>("/posts/:id/like", async (request) => {
  const { id: postId } = request.params
  const { id: userId } = request.decodedUser!
  const like = await prisma.like.upsert({
    where: { postId_userId: { postId, userId } },
    update: {},
    create: { postId, userId },
  })
  return like
})
fastify.post<{ Params: { postId: string }; Body: { content: string } }>(
  "/posts/:postId/comments",
  async (request) => {
    const { postId } = request.params
    const { id: userId } = request.decodedUser!
    const { content } = request.body
    return await prisma.comment.create({
      data: { postId, userId, content },
      include: { user: true },
    })
  },
)
fastify.post<{ Body: { postId?: string; userId?: string; reason: string } }>(
  "/reports",
  async (request) => {
    const { postId, userId, reason } = request.body
    const { id: reporterId } = request.decodedUser!
    await prisma.report.create({
      data: {
        ...(postId ? { postId } : {}),
        ...(userId ? { userId } : {}),
        reporterId,
        reason,
      },
    })
    await prisma.notification.create({
      data: {
        userId: "admin-id-placeholder",
        title: "Новая жалоба",
        content: reason,
        type: NotifType.ADMIN,
      },
    })
    return { message: "Жалоба отправлена" }
  },
)
fastify.put<{ Params: { id: string }; Body: { isHidden: boolean } }>(
  "/admin/posts/:id/hide",
  { preHandler: adminCheck },
  async (request) => {
    const { id } = request.params
    return await prisma.post.update({
      where: { id },
      data: { isHidden: request.body.isHidden },
    })
  },
)
fastify.get("/notifications", async (request) => {
  const { id: userId } = request.decodedUser!
  return await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  })
})
fastify.put<{ Params: { id: string } }>(
  "/notifications/:id/read",
  async (request) => {
    const { id } = request.params
    return await prisma.notification.update({
      where: { id },
      data: { isRead: true },
    })
  },
)
fastify.get("/admin/users", { preHandler: adminCheck }, async () => {
  return await prisma.user.findMany({ where: { deletedAt: null } })
})
fastify.get("/admin/logs", { preHandler: adminCheck }, async () => {
  return await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" } })
})
fastify.post<{ Params: { id: string }; Body: { xp: number } }>(
  "/admin/users/:id/xp",
  { preHandler: adminCheck },
  async (request) => {
    const { id } = request.params
    const { xp } = request.body
    await prisma.xpHistory.create({
      data: { userId: id, amount: xp, reason: "Admin adjustment" },
    })
    await updateUserLevel(id)
    return { message: "XP обновлён" }
  },
)
fastify.post("/ml/match", async (request) => {
  const response = await fetch(`${process.env.ML_SERVICE_URL}/match`, {
    method: "POST",
    body: JSON.stringify(request.body),
    headers: { "Content-Type": "application/json" },
  })
  const matches = await response.json()
  return matches
})
fastify.post("/ml/fraud", async (request) => {
  const response = await fetch(`${process.env.ML_SERVICE_URL}/fraud`, {
    method: "POST",
    body: JSON.stringify(request.body),
    headers: { "Content-Type": "application/json" },
  })
  const { isFraud } = await response.json()
  if (isFraud) {
    await prisma.auditLog.create({
      data: {
        action: "FRAUD_DETECTED",
        resource: JSON.stringify(request.body),
      },
    })
  }
  return { isFraud }
})
setInterval(async () => {
  console.log("Cron: Checking challenges...")
}, 3600000)
const start = async () => {
  try {
    await fastify.listen({
      port: Number(process.env.PORT) || 3000,
      host: "0.0.0.0",
    })
    console.log(`Сервер на http://localhost:${process.env.PORT || 3000}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()
process.on("SIGINT", async () => {
  await fastify.close()
  await prisma.$disconnect()
  process.exit(0)
})
