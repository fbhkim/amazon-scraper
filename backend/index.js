import express from 'express'
import axios from 'axios'
import { JSDOM } from 'jsdom'
import cors from 'cors'

const app = express()
const PORT = 3000

// Middleware para permitir CORS
app.use(cors())

// Endpoint para scraping
app.get('/api/scrape', async (req, res) => {
  const { keyword } = req.query

  if (!keyword) {
    return res.status(400).json({ error: 'O parâmetro keyword é obrigatório' })
  }

  try {
    const url = `https://www.amazon.com/s?k=${encodeURIComponent(keyword)}`
    const response = await axios.get(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    })

    const dom = new JSDOM(response.data)
    const document = dom.window.document

    const products = document.querySelectorAll('div.s-result-item')
    const results = []

    products.forEach(product => {
      const title = product.querySelector('h2 a span')?.textContent || 'N/A'
      const rating =
        product.querySelector('i.a-icon-star-small span')?.textContent || 'N/A'
      const reviews =
        product.querySelector('span.a-size-base')?.textContent || 'N/A'
      const image =
        product.querySelector('img.s-image')?.getAttribute('src') || 'N/A'

      if (title !== 'N/A') {
        results.push({ title, rating, reviews, image })
      }
    })

    res.json(results)
  } catch (error) {
    console.error('Erro ao fazer scraping:', error.message)
    res.status(500).json({ error: 'Erro ao processar a solicitação' })
  }
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})
