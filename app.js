const Koa = require('koa'); // import thư viện Koa
const Router = require('@koa/router'); // import Router
const { bodyParser } = require('@koa/bodyparser'); // import body parser
const fs=require('fs'); // import fs để đọc file
const app = new Koa(); // tạo app Koa
const router = new Router(); // tạo router

app.use(bodyParser()); // parse JSON request body
const filePath="./user.json"; // đường dẫn đến file user.json
function readUser(){ //tạo hàm đọc file user.json
    const data=fs.readFileSync(filePath,"utf-8"); // đọc file user.json
    return JSON.parse(data);
}
function writeUser(users) {
    fs.writeFileSync(
        filePath,
        JSON.stringify(users, null, 2)
    );
}

// GET /users
router.get('/users', (ctx) => {
const users = readUser(); //gọi hàm readUser
  ctx.body = users;
});


// POST /users
router.post('/users', (ctx) => {
    const users = readUser();
  const body = ctx.request.body;
const maxID=users.length >0 ? Math.max(...users.map((users) => users.id)): 0;

  const newUser = {
    id: maxID + 1,
    fullname: body.fullname,
    username: body.username,
    password: body.password,
    birthday: body.birthday
  };

  users.push(newUser);
writeUser(users);
  ctx.status = 201;
  ctx.body = newUser;
});


// GET /users/:id
router.get('/users/:id', (ctx) => {
    const users = readUser();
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
    const users = readUser();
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
writeUser(users);
  ctx.body = user;
});


// DELETE /users/:id
router.delete('/users/:id', (ctx) => {
    const users = readUser();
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
writeUser(users);
  ctx.body = 'Xoa thanh cong';
});


app.use(router.routes());
app.use(router.allowedMethods());

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});