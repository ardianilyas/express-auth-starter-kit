import { db } from "@/shared/db";
import { user } from "@/shared/db/schemas";
import { paginate } from "@/shared/utils/pagination";
import { count, desc } from "drizzle-orm";
import { seed } from "drizzle-seed";
import { beforeAll, describe, expect, it } from "vitest";

describe("users-pagination.test", () => {
  beforeAll(async () => {
    await seed(db, { user });
  });
  
  it("should return paginated users format", async () => {
    const result = await paginate({
      data: (offset, limit) =>
        db.select()
        .from(user)
        .orderBy(desc(user.createdAt))
        .limit(limit)
        .offset(offset),
      count: () =>
        db.select({ total: count() }).from(user),
      page: 1,
      perPage: 5,
    });

    console.log(JSON.stringify(result, null, 2));

    expect(result).toHaveProperty("data");
    expect(result).toHaveProperty("pagination");

    expect(result.pagination).toHaveProperty("total");
    expect(result.pagination).toHaveProperty("perPage");
    expect(result.pagination).toHaveProperty("from");
    expect(result.pagination).toHaveProperty("to");
    expect(result.pagination).toHaveProperty("currentPage");
    expect(result.pagination).toHaveProperty("nextCursor");
    expect(result.pagination).toHaveProperty("prevCursor");

    expect(result.pagination.perPage).toBe(5);
    expect(Array.isArray(result.data)).toBe(true);
  });
});
