import { and, eq } from "drizzle-orm"
import { db } from "../drizzle-client"
import { zipCodesTable, type ZipCode } from "../schema"

interface ListZipCodesParams {
  state: string
  city: string
  neighborhood: string
}

export class DrizzleZipCodesRepository {
  async findByZipCode(zipCode: string): Promise<ZipCode | null> {
    const result = await db
      .select()
      .from(zipCodesTable)
      .where(eq(zipCodesTable.zipCode, zipCode))

    return result[0] ?? null
  }


  async listZipCodes({ state, city, neighborhood }: ListZipCodesParams): Promise<ZipCode[]> {
    const zipCodes = await db
      .select()
      .from(zipCodesTable)
      .where(
        and(
          eq(zipCodesTable.state, state),
          eq(zipCodesTable.city, city), 
          eq(zipCodesTable.neighborhood, neighborhood)
        )
      )
      
    return zipCodes
  }

  async create(data: typeof zipCodesTable.$inferInsert): Promise<void> {
    await db.insert(zipCodesTable).values(data)
  }

  async save(data: typeof zipCodesTable.$inferInsert): Promise<void> {
    await db.update(zipCodesTable).set(data).where(eq(zipCodesTable.zipCode, data.zipCode))
  }
}