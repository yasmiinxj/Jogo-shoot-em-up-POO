/**
 * Definição de um prjétil para o jogo. Como herda de entidade ela tem os atributos de Entidade
 *
 */
class Bala extends Entidade{

    /**
     * Velocidade da bala
     * @type {number}
     * @private
     */
    #velocidade;
    #dano;
    #desvioX; // (novo) deslocamento lateral por frame (tiros em diagonal)

    /**
     * Cria uma nova instância de Bala.
     *
     * @param {number} x - o x da bala no plano 2D em pixel.
     * @param {number} y - o y da bala no plano 2D em pixel.
     * @param {number} l - a largura da bala no plano 2D em pixel.
     * @param {number} a - a altura da bala no plano 2D em pixel.
     * @param {number} velocidade - a velocidade de deslocamento em pixel da bala.
     * @param {number} dano - o dano que a bala causa ao acertar.
     * @param {number} desvioX - deslocamento lateral por frame (0 = tiro reto).
    */
    constructor(x, y, l, a, velocidade, dano, desvioX = 0){
        super(x, y, l, a);
        this.#velocidade = velocidade;
        this.#dano = dano;
        this.#desvioX = desvioX;
    }

    /**
     * Faz a bala se mover de forma autonoma em um setindo (somando ou subtarindo no plano 2D)
     * e um eixo (x ou y)
     * @param {number} sentido - o sentido que a bala segue (+1 ou -1)
     * @param {string} eixo - o eixo em que a bala segue (x ou y)
     */
    automover(sentido,eixo){
        if(eixo == "y"){
            this.setPosY(this.getPosY() + sentido*this.#velocidade);
            this.setPosX(this.getPosX() + this.#desvioX);
        }
        else{
            this.setPosX(this.getPosX() + sentido*this.#velocidade);
        }
        
    }
    /**
     * Verifica se a bala está fora da tela para ser removida da memória
     * @returns true se a bala estiver fora da tela
     */
    foraDaTela() {
        return this.getPosY() < -this.getAltura() || this.getPosY() > height ||
               this.getPosX() < -this.getLargura() || this.getPosX() > width;
    }

    show(){
        if(this.getImagem()){
            super.show();
        } else {
            fill("#fde047");
            rect(this.getPosX(), this.getPosY(), this.getLargura(), this.getAltura());
        }
    }

    setDano(d){
        this.#dano = d;
    }

    getDano(){
        return this.#dano;
    }

    getVelocidade(){
        return this.#velocidade;
    }
    setVelocidade(v){
        this.#velocidade = v;
    }

    getDesvioX(){
        return this.#desvioX;
    }
    setDesvioX(d){
        this.#desvioX = d;
    }
}
