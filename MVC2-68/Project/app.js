const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const promiseRoutes = require('./routes/promiseRoutes');
const politicianRoutes = require('./routes/politicianRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'exam',
  resave: false,
  saveUninitialized: true
}));

app.get('/', (req, res) => {
  res.redirect('/login');
});
app.use(authRoutes);
app.use('/promises', promiseRoutes);
app.use('/politicians', politicianRoutes);


app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
