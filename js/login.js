const f = document.getElementById('form'), err = document.getElementById('err'), box = document.querySelector('.card');
if (ARDI_AUTH.enabled && ARDI_AUTH.session()) location.replace('index.html');
document.getElementById('eye').onclick = () => {
  const p = document.getElementById('pass');
  p.type = p.type === 'password' ? 'text' : 'password';
};
f.addEventListener('submit', e => {
  e.preventDefault();
  const u = document.getElementById('user').value.trim(), p = document.getElementById('pass').value;
  if (ARDI_AUTH.login(u, p)) {
    document.querySelector('.go').textContent = 'جاري الدخول…';
    setTimeout(() => location.replace('index.html'), 500);
  } else {
    err.textContent = 'بيانات الدخول غير صحيحة أو غير مصرّح لك بالوصول';
    box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
  }
});
