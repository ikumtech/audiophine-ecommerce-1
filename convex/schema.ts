import { defineSchema, defineTable } from "convex/server";

export default defineSchema({
  orders: defineTable({
    name: "string",
    email: "string",
    phone: "string",
    address: "string",
    city: "string",
    country: "string",
    zip: "string",
    paymentMethod: "string",
    eMoneyNumber: "string?",
    eMoneyPin: "string?",
    items: "json",
    totals: "json",
    createdAt: "number",
  }),
});
