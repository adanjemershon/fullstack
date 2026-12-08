import express from 'express'
import {getNames, createName, updateName, deleteName} from '../controllers/nameController.js'

const router = express.Router();

router.get('/', getNames)

router.post('/', createName)

router.put('/:id', updateName)

router.delete('/:id', deleteName)

export default router