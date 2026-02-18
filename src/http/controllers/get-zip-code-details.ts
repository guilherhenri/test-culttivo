import type { Request, Response } from 'express'
import { z } from 'zod'

import { DrizzleZipCodesRepository } from '../../database/repositories/drizzle-zip-codes-repository'
import { VIACEPService } from '../../services/viacep-service'

const listZipCodesParamsSchema = z.object({
  code: z.string().min(8).max(9).regex(/^[0-9-]+$/).transform((value => value.replace('-', ''))),
})

export async function getZipCodeDetails(req: Request, res: Response) {
  const { code } = listZipCodesParamsSchema.parse(req.params)
  
  const drizzleZipCodesRepository = new DrizzleZipCodesRepository()

  const zipCode = await drizzleZipCodesRepository.findByZipCode(code)

  if (zipCode) {
    return res.json({
      zipCode
    })
  }

  const viacepService = new VIACEPService()

  const zipCodeFromVIACEP = await viacepService.get(code)

  if (zipCodeFromVIACEP) {
    await drizzleZipCodesRepository.create({
      zipCode: zipCodeFromVIACEP.cep.replace('-', ''),
      state: zipCodeFromVIACEP.uf,
      city: zipCodeFromVIACEP.localidade,
      street: zipCodeFromVIACEP.logradouro,
      neighborhood: zipCodeFromVIACEP.bairro,
    })
  }

  return res.json({
    zipCode: zipCodeFromVIACEP
  })
}