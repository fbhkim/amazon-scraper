import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

async function scrape() {
  const keyword = document.getElementById('keyword').value.trim()
  const resultsDiv = document.getElementById('results')

  if (!keyword) {
    resultsDiv.innerHTML =
      '<p style="color: red;">Por favor, insira uma palavra-chave.</p>'
    return
  }

  resultsDiv.innerHTML = '<p>Carregando...</p>'

  try {
    const response = await fetch(
      `http://localhost:3000/api/scrape?keyword=${encodeURIComponent(keyword)}`
    )
    const data = await response.json()

    if (response.ok) {
      resultsDiv.innerHTML = ''
      if (data.length === 0) {
        resultsDiv.innerHTML = '<p>Nenhum resultado encontrado.</p>'
        return
      }

      data.forEach(product => {
        const productDiv = document.createElement('div')
        productDiv.className = 'product'
        productDiv.innerHTML = `
          <img src="${product.image}" alt="${product.title}">
          <h3>${product.title}</h3>
          <p>Avaliação: ${product.rating}</p>
          <p>Avaliações: ${product.reviews}</p>
        `
        resultsDiv.appendChild(productDiv)
      })
    } else {
      resultsDiv.innerHTML = `<p style="color: red;">Erro: ${data.error}</p>`
    }
  } catch (error) {
    resultsDiv.innerHTML =
      '<p style="color: red;">Erro ao conectar ao servidor.</p>'
  }
}
