const express = require('express')
const { createSpeech } = require('../controllers/ttsController')

const router = express.Router()

router.post('/', createSpeech)

module.exports = router
