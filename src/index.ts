export function comparerNombres(nbre1: number,nbre2:number ):string {
    if(nbre1>nbre2){
        return "Le premier est plus grand";
    }
    else if(nbre2>nbre1){
        return "Le deuxième est plus grand";
    }
    else {
        return "Les deux sont égaux";
    }
}