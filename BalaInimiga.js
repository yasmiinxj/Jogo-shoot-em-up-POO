/**
 * (novo) Bala disparada pelos inimigos. Herda de Bala.
 * Atributo novo: #origem (quem atirou).
 */
class BalaInimiga extends Bala{
  #origem;

  constructor(x, y, desvioX = 0, dano = 10, origem = "inimigo"){
    super(x, y, 14, 14, 4, dano, desvioX); // super(): chama o construtor de Bala
    this.#origem = origem;
    this.setImagem(Recursos.get("balaInimiga"));
  }

  getOrigem(){
    return this.#origem;
  }
  setOrigem(o){
    this.#origem = o;
  }

  // sobrescreve show: se não tiver imagem, desenha um círculo laranja
  show(){
    if(this.getImagem()){
      super.show();
    } else {
      fill("#f97316");
      circle(this.getCentroX(), this.getCentroY(), this.getLargura());
    }
  }
}
