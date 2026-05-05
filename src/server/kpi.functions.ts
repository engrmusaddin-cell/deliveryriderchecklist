import { createServerFn } from '@tanstack/react-start';
import { db } from '../../db/index.js';
import { dailyKpis } from '../../db/schema.js';
import { desc } from 'drizzle-orm';

export const getDailyKpis = createServerFn({ method: 'GET' }).handler(async () => {
  const kpis = await db.select().from(dailyKpis).orderBy(desc(dailyKpis.date));
  return kpis;
});

export const addDailyKpi = createServerFn({ method: 'POST' })
  .inputValidator((data: any) => data)
  .handler(async ({ data }) => {
    const [kpi] = await db.insert(dailyKpis).values(data).returning();
    return kpi;
  });
