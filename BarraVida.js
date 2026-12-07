/**
 * (novo) Barra de vida. Herda de Hud. Atributos novos: #valor e #maximo (privados).
 */
class BarraVida extends Hud{
  #valor;
  #maximo;

  constructor(x, y, l, a, rotulo){
    super(x, y, l, a, "#22c55e", "white");
    this.#valor = 1;
    this.#maximo = 1;
    this.setTexto(rotulo);
  }

  atualizar(valor, maximo){
    this.#valor = valor;
    this.#maximo = maximo;
  }

  getValor(){
    return this.#valor;
  }
  setValor(v){
    this.#valor = v;
  }
  getMaximo(){
    return this.#maximo;
  }
  setMaximo(m){
    this.#maximo = m;
  }

  show(){
    const pct = this.#maximo > 0 ? this.#valor / this.#maximo : 0;
    // fundo
    fill(50);
    stroke(this.getBorda());
    strokeWeight(1);
    rect(this.getPosX(), this.getPosY(), this.getLargura(), this.getAltura());
    noStroke();
    // parte cheia (verde > amarelo > vermelho)
    if (pct > 0.5) this.setCor("#22c55e");
    else if (pct > 0.25) this.setCor("#eab308");
    else this.setCor("#ef4444");
    fill(this.getCor());
    rect(this.getPosX(), this.getPosY(), this.getLargura() * pct, this.getAltura());
    // texto
    fill("white");
    textAlign(LEFT, CENTER);
    textSize(12);
    text(this.getTexto() + " " + this.#valor + "/" + this.#maximo, this.getPosX() + 6, this.getPosY() + this.getAltura() / 2);
  }
}
