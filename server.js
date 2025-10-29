import Koa from 'koa';
import Router from 'koa-router';
import { openDb } from './db.js';

const app = new Koa();
const router = new Router();

router.get('/', ctx => {
  ctx.body = 'Hello from Koa!';
});

router.get('/users', async ctx => {
  const db = await openDb();
  const users = await db.all('SELECT * FROM users');
  ctx.body = users;
});

app.use(router.routes()).use(router.allowedMethods());

app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});
