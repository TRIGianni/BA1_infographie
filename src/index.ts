export function donnerAppreciation(note:number):string{
    if (note < 0 || note > 20) {
        return "Note invalide";
    } else if (note <= 7) {
        return "Très faible";
    } else if (note <= 12) {
        return "Moyenne";
    } else if (note <= 16) {
        return "Bien";
    } else {
        return "Excellent";
    }
}