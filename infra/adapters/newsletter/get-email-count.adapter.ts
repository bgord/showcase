import * as Newsletter from "+newsletter";
import * as tools from "@bgord/tools";

class GetEmailCountQueryDrizzle implements Newsletter.Queries.GetEmailCount {
  async execute(_email: tools.EmailType): Promise<tools.IntegerNonNegativeType> {
    return tools.Int.nonNegative(0);
  }
}

export const GetEmailCountQuery = new GetEmailCountQueryDrizzle();
