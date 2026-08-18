// Contador de Likes
let likes = 0;

const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');

likeBtn.addEventListener('click', () => {
  likes++;
  
  // Atualiza a contagem com concordância plural/singular
  likeCount.textContent = `${likes} ${likes === 1 ? 'curtida' : 'curtidas'}`;
  
  // Dispara a animação de pulso no contador
  likeCount.classList.add('pulse-animation');
  
  // Remove a classe para permitir a animação no próximo clique
  setTimeout(() => {
    likeCount.classList.remove('pulse-animation');
  }, 300);
});
