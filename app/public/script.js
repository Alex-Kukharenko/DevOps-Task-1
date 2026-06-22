fetch('/api/greeting')
  .then((res) => res.json())
  .then((data) => {
    document.getElementById('greeting').innerHTML = `${data.greeting}, <span>друг</span>!`
    document.getElementById('visits').textContent = `Вы посетитель №${data.visitCount}`
  })
  .catch((err) => console.error('Ошибка загрузки данных:', err))
