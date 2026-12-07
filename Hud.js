class Hud extends Entidade{
      #cor;
      #borda;
      #texto;
      #temTexto;  
      constructor(x,y,l,a,cor,borda){
        super(x,y,l,a);
        this.#cor = cor;
        this.#borda = borda || "white";
        this.#texto = "";
        this.#temTexto = false;
      }
      show(){
        fill(this.#cor);
        stroke(this.#borda);
        strokeWeight(1);
        rect(this.getPosX(), this.getPosY(), this.getLargura(), this.getAltura());
        noStroke();
        if(this.#temTexto){
          fill("white");
          textAlign(LEFT, CENTER);
          textSize(12);
          text(this.#texto, this.getPosX() + 6, this.getPosY() + this.getAltura() / 2);
        }
      }
      getCor(){
        return this.#cor;
      }
      setCor(c){
        this.#cor = c;
      }  
      getBorda(){
        return this.#borda;
      }
      setBorda(b){
        this.#borda = b;
      }
      getTexto(){
        return this.#texto;
      }
      setTexto(t){
        this.#texto = t;
        this.#temTexto = (t !== "");
      }
}
