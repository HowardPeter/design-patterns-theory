import express from 'express'
const app = express()

app.use(logger) // Application middleware nên đặt ở trên các router

function logger(req, res, next) {
  console.log(req.originalUrl);
  next();
}

function auth(req, res, next) {
  if (req.query.admin === 'true') {
    console.log("Auth");
    req.admin = true // Truyền dữ liệu tới route
    next();
    return;
  }
  res.send("No auth") // Nếu không có return, node sẽ quay lại và thực thi dòng sau next()
}

app.use((req, res, next) => {
  console.log('Middleware 1: trước next()');
  next();
  console.log('Middleware 1: sau next()'); // Vẫn chạy, nhưng chạy SAU khi toàn bộ response kết thúc
});

app.use((req, res, next) => {
  console.log('Middleware 2: trước next()');
  next();
  console.log('Middleware 2: sau next()');
});

app.get('/', (req, res) => {
  res.send("Home page")
})
// Kết quả:
// /
// Middleware 1: trước next()
// Middleware 2: trước next()
// Middleware 2: sau next()
// Middleware 1: sau next()

app.get('/user', auth, (req, res) => {
  console.log(`User is admin: ${req.admin}`);
  res.send("User")
})
// Kết quả:
// /user?admin=true
// Middleware 1: trước next()
// Middleware 2: trước next()
// Auth
// User is admin: true
// Middleware 2: sau next()
// Middleware 1: sau next()

app.listen(3000, () => console.log('Server is listening on port 3000!'))