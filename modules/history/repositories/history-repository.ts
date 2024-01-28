import * as bg from "@bgord/node";

import * as VO from "../value-objects";
import * as infra from "../../../infra";

type HistoryPayloadType = Pick<
  VO.HistoryType,
  "createdAt" | "correlationId" | "operation"
> & { payload: Record<string, unknown> };

export class HistoryRepository {
  static async append(payload: HistoryPayloadType) {
    const data = VO.History.parse(payload);
    await infra.db.history.create({ data });
  }

  static async pagedList(
    where: Pick<VO.HistoryType, "correlationId">,
    pagination: bg.PaginationType,
  ) {
    const [total, histories] = await infra.db.$transaction([
      infra.db.history.count({ where }),
      infra.db.history.findMany({
        where,
        orderBy: { createdAt: "desc" },
        ...pagination.values,
      }),
    ]);

    const result = histories.map((item) => ({
      ...item,
      payload: item.payload ? JSON.parse(item.payload) : {},
      createdAt: bg.RelativeDate.truthy(Number(item.createdAt)),
    }));

    return bg.Pagination.prepare({ total, pagination, result });
  }

  static async clear(where: Pick<VO.HistoryType, "correlationId">) {
    await infra.db.history.deleteMany({ where });
  }
}
