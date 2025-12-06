import express from "express";
import courses from "./courses.json" with { type: "json" };
import ordersJson from "./orders.json" with { type: "json" };
import Razorpay from "razorpay";
import cors from "cors";
import { writeFile } from "node:fs/promises";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

const instance = new Razorpay({
  key_id: process.env.RZP_TEST_KEY_ID,
  key_secret: process.env.RZP_TEST_CLIENT_SECRET,
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json(courses);
});

app.post("/cart/checkout", async (req, res) => {
  const { courseIds, user } = req.body;

  const selectedCourses = [];

  for (const id of courseIds) {
    const course = courses.find((c) => c.id === id);

    if (!course) {
      return res.status(400).json({ error: `Invalid course ID: ${id}` });
    }
    selectedCourses.push(course);
  }

  // Check for already purchased courses
  const alreadyPurchased = ordersJson
    .filter((order) => order.orderStatus === "paid")
    .flatMap((order) => order.courses || [])
    .map((c) => c.courseId);

  const courseToPurchase = selectedCourses.filter(
    (course) => !alreadyPurchased.includes(course.id)
  );

  if (courseToPurchase.length === 0) {
    return res.status(409).json({ error: "All courses already purchased" });
  }

  const totalAmount = courseToPurchase.reduce((sum, c) => sum + c.price, 0);

  const order = await instance.orders.create({
    amount: totalAmount * 100,
    currency: "INR",
    notes: {
      courseIds: courseToPurchase.map((c) => c.id).join(","),
    },
  });

  ordersJson.push({
    orderId: order.id,
    orderStatus: "pending",
    courses: courseToPurchase.map((c) => ({
      courseId: c.id,
      courseName: c.name,
    })),
    totalAmount: totalAmount,
    createdAt: new Date().toISOString(),
  });
  await writeFile("./orders.json", JSON.stringify(ordersJson, null, 2));

  return res.status(201).json({
    orderId: order.id,
    totalAmount: totalAmount,
    courses: courseToPurchase,
  });
});

app.post("/complete-order", async (req, res) => {
  const { orderId, userName, userContact } = req.body;

  if (!orderId) {
    return res.status(400).json({ error: "Order id is missing" });
  }

  const pendingOrder = ordersJson.find(
    (order) => order.orderId === orderId && order.orderStatus === "pending"
  );

  if (!pendingOrder) {
    return res.status(400).json({ error: "Order not found" });
  }

  const checkOrder = await instance.orders.fetch(orderId);
  if (checkOrder.status !== "paid") {
    return res.status(400).json({ error: "Payment not completed" });
  }

  pendingOrder.orderStatus = "paid";
  pendingOrder.orderId = orderId;
  pendingOrder.userName = userName;
  pendingOrder.userContact = userContact;
  pendingOrder.paidAt = new Date().toISOString();

  await writeFile("./orders.json", JSON.stringify(ordersJson, null, 2));

  return res
    .status(201)
    .json({ message: "Order has been paid successfully", status: "success" });
});

app.get("/purchased-courses", (req, res) => {
  const purchasedCourseIds = ordersJson
    .filter((order) => order.orderStatus === "paid")
    .flatMap((order) => {
      if (order.courses) {
        return order.courses.map((c) => c.courseId);
      } else if (order.courseId) {
        return [order.courseId];
      }

      return [];
    });

  const uniqueCoursesId = [...new Set(purchasedCourseIds)];

  return res.json({ purchasedCourseIds: uniqueCoursesId });
});

app.listen(4000, () => {
  console.log("Server started");
});
