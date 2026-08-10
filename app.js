const Koa = require('koa');

const app = new Koa();

app.use(async (ctx) => {
  if (ctx.path === '/hello' && ctx.method === 'GET') {
    const name = ctx.query.name;

    if (name) {
      ctx.body = `hello, ${name}!`;
    } else {
      ctx.body = 'hello world!';
    }

    return;
  }

  ctx.status = 404;
  ctx.body = 'Not Found';
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});