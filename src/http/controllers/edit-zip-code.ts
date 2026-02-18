import type { Request, Response } from 'express'

export function editZipCode(req: Request, res: Response) {
  res.json({
    message: 'edit zip code'
  })
}