const env = require('./src/config/env');
const app = require('./src/app');
const { initDb } = require('./src/config/db');

initDb();

app.listen(env.PORT, () => {
  console.log(`Kibi CE2 API running on http://localhost:${env.PORT}`);
});
