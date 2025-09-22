export function estPairEtPositif(nombre: number):boolean {

    let estPair : boolean;

    let reste = nombre%2;
    if (reste==0) {
        estPair =true;
    }
    else {
        estPair = false
    }

    let positif = nombre>0;
    let pairEtPosisif = estPair&&positif;

    if(pairEtPosisif){
        return true;
    }
    else {
        return false;
    }

}