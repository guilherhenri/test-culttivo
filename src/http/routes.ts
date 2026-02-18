import express from 'express'
import { listZipCodes } from './controllers/list-zip-codes'
import { getZipCodeDetails } from './controllers/get-zip-code-details'
import { editZipCode } from './controllers/edit-zip-code'
import { toggleZipCodeFavorite } from './controllers/toggle-zip-code-favorite'
import { listFavoriteZipCodes } from './controllers/list-favorite-zip-codes'

export const router = express.Router()

router.get('/zip-codes', listZipCodes)
router.get('/zip-codes/:code', getZipCodeDetails)
router.get('/zip-codes-favorites', listFavoriteZipCodes)
router.put('/zip-codes', editZipCode)
router.patch('/zip-codes/:code', toggleZipCodeFavorite)