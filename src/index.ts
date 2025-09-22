export function verifierLettre(lettre :string): string{

    let unCaractere :boolean;
    unCaractere = lettre.length== 1;

    if(!unCaractere){
        return "invalide"
    }

    if (lettre >= "A" && lettre <= "Z") {
        return "majuscule";
    }

    if (lettre >= "a" && lettre <= "z") {
        return "minuscule";
    }

    return "invalide"
}