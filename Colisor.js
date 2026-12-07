class Colisor{

    constructor(){

    }

    /**
     * Verifica se dois retângulos (Entidades) se sobrepõem.
     * (Feito direto aqui para não depender da biblioteca p5.collide2D.)
     */
    static verificar(objeto, rival){
        const bx = objeto.getPosX();
        const by = objeto.getPosY();
        const lb = objeto.getLargura();
        const ab = objeto.getAltura();
        const rx = rival.getPosX();
        const ry = rival.getPosY();
        const rl = rival.getLargura();
        const ra = rival.getAltura();
        return bx < rx + rl && bx + lb > rx && by < ry + ra && by + ab > ry;
    }

    /**
     * (novo) Devolve o índice do primeiro item da lista que colide com o objeto, ou -1.
     */
    static primeiroColidindo(objeto, lista){
        for(let i = 0; i < lista.length; i++){
            if(Colisor.verificar(objeto, lista[i])){
                return i;
            }
        }
        return -1;
    }
}
