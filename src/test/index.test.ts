import {messageAccueil} from '../index';

describe('Message d’accueil personnalisé ', () => {
    test('Doit retouner le message : Bonjour, Alice! Bienvenue.', () => {
        expect(messageAccueil("Alice")).toEqual('Bonjour, Alice! Bienvenue.');
    });
});