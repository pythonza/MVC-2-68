function login(req, res) {
  req.session.role = req.body.username === 'admin' ? 'admin' : 'user';
  res.redirect('/promises');
}

function logout(req, res) {
  req.session.destroy();
  res.redirect('/login');
}

module.exports = { login, logout };
