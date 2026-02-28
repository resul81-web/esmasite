const container = document.getElementById('random-esma-container');

function createRandomEsma() {
  const esma = document.createElement('div');
  esma.className = 'random-esma';
  esma.textContent = 'ESMA';

  // Rastgele konum
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  esma.style.left = x + 'px';
  esma.style.top = y + 'px';

  container.appendChild(esma);

  // 4 saniye sonra sil
  setTimeout(() => {
    esma.remove();
  }, 4000);
}

// Her 0.5 saniyede bir rastgele ESMA oluştur
setInterval(createRandomEsma, 500);
