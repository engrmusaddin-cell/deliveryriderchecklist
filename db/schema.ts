import { pgTable, serial, text, date, integer, real } from "drizzle-orm/pg-core";

export const dailyKpis = pgTable("daily_kpis", {
  id: serial().primaryKey(),
  date: date("date").notNull(),
  branch: text("branch").notNull(),
  arrival: integer("arrival").notNull().default(0),
  rts: integer("rts").notNull().default(0),
  delivery: integer("delivery").notNull().default(0),
  pod: integer("pod").notNull().default(0),
  reverse: integer("reverse").notNull().default(0),
  onTimePickup: integer("on_time_pickup").notNull().default(0),
  cod: real("cod").notNull().default(0),
  online: real("online").notNull().default(0),
});
