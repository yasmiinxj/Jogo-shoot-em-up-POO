class Nave extends Entidade {
  #velocidade;
  #mira;
  #energia;
  #energiaMax;
  #cooldown;
  #ultimoTiro;

  constructor(x, y, l, a, vel,mira,energia) {
    super(x, y, l, a);
    this.#velocidade = vel;
    this.#mira = mira;
    this.#energia = energia;
    this.#energiaMax = energia;
    this.#cooldown = 300;
    this.#ultimoTiro = 0;
  }

  mover(sentido) {
    
    this.setPosX(this.getPosX() + sentido.dx * this.#velocidade);
    this.setPosY(this.getPosY() + sentido.dy * this.#velocidade);
    // mantém a nave dentro da tela
    this.setPosX(constrain(this.getPosX(), 0, width - this.getLargura()));
    this.setPosY(constrain(this.getPosY(), 0, height - this.getAltura()));
  }

  /**
   * Dispara. Devolve uma lista de balas (vazia se ainda estiver em cooldown).
   */
  atirar(){
    const agora = millis();

    // Se o tempo decorrido for menor que o cooldown, não dispara
    if (agora - this.#ultimoTiro < this.#cooldown) {
      return [];
    }

    // Atualiza o registro do último disparo
    this.#ultimoTiro = agora;

    let larguraBala = 6;
    let alturaBala = 15;
    let centroX = this.getPosX() + this.getLargura() / 2 - larguraBala / 2;
    // a bala sai pela frente da nave, de acordo com a mira (NORTE sai por cima, SUL por baixo)
    let y = this.#mira.sentido < 0
      ? this.getPosY() - alturaBala
      : this.getPosY() + this.getAltura();

    return [new Bala(centroX, y, larguraBala, alturaBala, 7, 1)];
  }

  // (novo) tira energia da nave (nunca fica abaixo de 0)
  levarDano(dano) {
    this.setEnergia(this.#energia - dano);
  }

  // (novo) recupera energia (nunca passa do máximo)
  curar(valor) {
    this.setEnergia(this.#energia + valor);
  }

  estaViva() {
    return this.#energia > 0;
  }

  setVelocidade(v) {
    this.#velocidade = v;
  }

  getVelocidade() {
    return this.#velocidade;
  }

  setMira(m){
    this.#mira = m;
  }
  
  getMira(){
    return this.#mira;
  }

  getEnergia(){
    return this.#energia;
  }

  setEnergia(x){
    this.#energia = Math.max(0, Math.min(x, this.#energiaMax));
  }

  getEnergiaMax(){
    return this.#energiaMax;
  }

  setEnergiaMax(m){
    this.#energiaMax = m;
  }

  setCooldown(ms) {
    this.#cooldown = ms;
  }

  getCooldown() {
    return this.#cooldown;
  }

  setUltimoTiro(ms) {
    this.#ultimoTiro = ms;
  }

  getUltimoTiro() {
    return this.#ultimoTiro;
  }
}
