import type { Request, Response } from 'express'
import { z } from 'zod'
import { DrizzleZipCodesRepository } from '../../database/repositories/drizzle-zip-codes-repository'
import { VIACEPService } from '../../services/viacep-service'

const listZipCodesQuerySchema = z.object({
  state: z.string().length(2),
  city: z.string().min(1),
  neighborhood: z.string().min(1),
})

export async function listZipCodes(req: Request, res: Response) {
  const { state, city, neighborhood } = listZipCodesQuerySchema.parse(req.query)

  const drizzleZipCodesRepository = new DrizzleZipCodesRepository()

  const zipCodes = await drizzleZipCodesRepository.listZipCodes({
    state,
    city,
    neighborhood
  })

  if (zipCodes.length > 0) {
    return res.json({
      zipCodes
    })
  }

  const viacepService = new VIACEPService()

  const zipCodesFromVIACEP = await viacepService.list({
    state,
    city,
    neighborhood
  })

  if (zipCodesFromVIACEP.length > 0) {
    zipCodesFromVIACEP.forEach(async (zipCode) => {
      const zipCodeAlreadyExists = await drizzleZipCodesRepository.findByZipCode(zipCode.cep)

      if (!zipCodeAlreadyExists) {
        await drizzleZipCodesRepository.create({
          zipCode: zipCode.cep.replace('-', ''),
          state: zipCode.uf,
          city: zipCode.localidade,
          street: zipCode.logradouro,
          neighborhood: zipCode.bairro,
        })
      }
    })
  }

  return res.json({
    zipCodes: zipCodesFromVIACEP
  })
}