const express = require('express');
const articles = require('./routes/articles');

/** Приложение Express отдельно от запуска — так его удобно подключать в тестах. */
const app = express();

app.use(express.json({ limit: '100kb' }));

app.use('/api/articles', articles);

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Битый JSON в теле запроса — ошибка клиента, а не сервера.
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Тело запроса — не JSON' });
  }
  console.error(error);
  return res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;
