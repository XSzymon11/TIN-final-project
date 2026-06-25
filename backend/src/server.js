const env = require('./config/env');
const app = require('./app');

app.listen(env.PORT, '::', () => {
  console.log(`Backend (localhost only): http://localhost:${env.PORT}`);
});
