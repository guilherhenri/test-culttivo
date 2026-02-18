import type { Request, Response } from 'express'

export function listFavoriteZipCodes(req: Request, res: Response) {
  res.json({
    message: 'list favorite zip codes'
  })
}