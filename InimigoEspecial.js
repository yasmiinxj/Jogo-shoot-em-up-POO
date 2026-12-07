/**
 * (novo) Inimigo especial: maior, tem mais vida e atira 3 balas por vez. Herda de Inimigo.
 * Atributo novo (privado): #balasPorTiro
 */
class InimigoEspecial extends Inimigo {
  #balasPorTiro;

  constructor(x, y) {
    super(x, y, 64, 64, 0.9, 8, 50); // 8 de energia, vale 50 pontos
    this.#balasPorTiro = 3;
  }

  // MÉTODO ESTÁTICO
  static criar() {
    return new InimigoEspecial(random(0, width - 64), -64);
  }

  getBalasPorTiro() {
    return this.#balasPorTiro;
  }
  setBalasPorTiro(n) {
    this.#balasPorTiro = n;
  }

  // atira com mais frequência
  sortearCooldown() {
    return random(800, 1400);
  }

  // dispara um leque de balas (esquerda, reta, direita)
  criarBalas() {
    const balas = [];
    const n = this.#balasPorTiro;
    for (let i = 0; i < n; i++) {
      const desvio = (i - (n - 1) / 2) * 1.2;
      balas.push(new BalaInimiga(this.getCentroX() - 7, this.getPosY() + this.getAltura(), desvio, 12, "especial"));
    }
    return balas;
  }

  // sobrescreve show: pinta o inimigo de roxo
  show() {
    tint(255, 110, 255);
    super.show();
    noTint();
  }
}
