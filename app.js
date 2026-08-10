const Koa = require('koa'); // import thư viện Koa
const Router = require('@koa/router'); // import Router
const { bodyParser } = require('@koa/bodyparser'); // import body parser

const app = new Koa(); // tạo app Koa
const router = new Router(); // tạo router

app.use(bodyParser()); // parse JSON request body

let users = []; // mảng lưu danh sách user
let nextID = 1; // id tự tăng


// GET /users
router.get('/users', (ctx) => {
  ctx.body = users;
});


// POST /users
router.post('/users', (ctx) => {
  const body = ctx.request.body;

  const newUser = {
    id: nextID,
    fullname: body.fullname,
    username: body.username,
    password: body.password,
    birthday: body.birthday
  };

  nextID++;

  users.push(newUser);

  ctx.status = 201;
  ctx.body = newUser;
});


// GET /users/:id
router.get('/users/:id', (ctx) => {
  const id = Number(ctx.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    ctx.status = 404;
    ctx.body = {
      message: 'Khong tim thay nguoi dung'
    };
    return;
  }

  ctx.body = user;
});


// PUT /users/:id
router.put('/users/:id', (ctx) => {
  const id = Number(ctx.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    ctx.status = 404;
    ctx.body = {
      message: 'Khong tim thay nguoi dung'
    };
    return;
  }

  const body = ctx.request.body;

  if (body.fullname !== undefined) {
    user.fullname = body.fullname;
  }

  if (body.username !== undefined) {
    user.username = body.username;
  }

  if (body.password !== undefined) {
    user.password = body.password;
  }

  if (body.birthday !== undefined) {
    user.birthday = body.birthday;
  }

  ctx.body = user;
});


// DELETE /users/:id
router.delete('/users/:id', (ctx) => {
  const id = Number(ctx.params.id);

  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    ctx.status = 404;
    ctx.body = {
      message: 'Khong tim thay nguoi dung'
    };
    return;
  }

  users.splice(index, 1);

  ctx.body = 'Xoa thanh cong';
});


app.use(router.routes());
app.use(router.allowedMethods());

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});