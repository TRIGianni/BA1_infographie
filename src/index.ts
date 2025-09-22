export function estBissextile(annee: number) {
    let divisiblePar4EtNonPar100 = annee % 4 == 0 && annee % 100 !== 0;
    let divisiblePar400 = annee % 400 == 0;

    let est_Bissextile = divisiblePar4EtNonPar100 ||divisiblePar400;

    if(est_Bissextile) {
        return true;
    }
    else {
        return false;
    }
}