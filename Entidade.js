class Entidade {
  #posX;
  #posY;
  #largura;
  #altura;
  #imagem; // (novo) imagem opcional da entidade

  constructor(x, y, l, a) {
    this.#posX = x;
    this.#posY = y;
    this.#largura = l;
    this.#altura = a;
    this.#imagem = null;
  }

  show() {
    if (this.#imagem) {
      image(this.#imagem, this.#posX, this.#posY, this.#largura, this.#altura);
    } else {
      fill("white");
      rect(this.#posX, this.#posY, this.#largura, this.#altura);
    }
  }

  getPosX() {
    return this.#posX;
  }
  setPosX(x) {
    this.#posX = x;
  }
  getPosY() {
    return this.#posY;
  }
  setPosY(y) {
    this.#posY = y;
  }
  getLargura() {
    return this.#largura;
  }
  setLargura(l) {
    this.#largura = l;
  }
  getAltura() {
    return this.#altura;
  }
  setAltura(a) {
    this.#altura = a;
  }
  getImagem() {
    return this.#imagem;
  }
  setImagem(img) {
    this.#imagem = img;
  }

  // (novo) centro da entidade, útil para posicionar tiros
  getCentroX() {
    return this.#posX + this.#largura / 2;
  }
  getCentroY() {
    return this.#posY + this.#altura / 2;
  }

  getTipo() {
    return this.constructor.name; // Retorna "Nave", "Bala" ou "Entidade"
  }
}
