const express = require('express')
const path = require('path')

const app = express()
const PORT = process.env.PORT || 3000

let visitCount = 0

function getGreetingByTime() {
  const hour = new Date().getHours()

  if (hour >= 5 && hour < 12) return 'Доброе утро'
  if (hour >= 12 && hour < 18) return 'Добрый день'
  if (hour >= 18 && hour < 23) return 'Добрый вечер'
  return 'Доброй ночи'
}

app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/api/greeting', (req, res) => {
  visitCount += 1

  res.json({
    greeting: getGreetingByTime(),
    visitCount,
    serverTime: new Date().toISOString(),
  })
})

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
