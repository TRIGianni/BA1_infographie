import {estPairEtPositif} from '../index';

describe('Vérifier un nombre s’il est pair et positif', () => {
    test('Le nombre est pair et positif', () => {
        expect(estPairEtPositif(10)).toEqual(true);
    });
    test('Le nombre pair et négatif', () => {
        expect(estPairEtPositif(-10)).toEqual(false);
    });

    test('Le nombre impair et positif', () => {
        expect(estPairEtPositif(11)).toEqual(false);
    });


});