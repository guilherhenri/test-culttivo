import type { Request, Response } from 'express'
import { z } from 'zod'

import { DrizzleZipCodesRepository } from '../../database/repositories/drizzle-zip-codes-repository'

const listZipCodesParamsSchema = z.object({
  code: z.string().min(8).max(9).regex(/^[0-9-]+$/).transform((value => value.replace('-', ''))),
})

export async function toggleZipCodeFavorite(req: Request, res: Response) {
  const { code } = listZipCodesParamsSchema.parse(req.params)
    
  const drizzleZipCodesRepository = new DrizzleZipCodesRepository()
  
  const zipCode = await drizzleZipCodesRepository.findByZipCode(code)

  if (!zipCode) {
    throw new Error('Zip code not found')
  }

  await drizzleZipCodesRepository.save({
    ...zipCode,
    isFavorited: !zipCode.isFavorited,
  })

  res.status(204).send()
}