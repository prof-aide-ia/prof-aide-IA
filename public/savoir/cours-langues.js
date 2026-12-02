// Cours de langues facon Duolingo : 4 langues, 6 lecons chacune (mot francais -> mot dans la langue)
(function (root) {
  root.COURS_LANGUES = {
    en: {
      nom: 'Anglais', drapeau: '🇬🇧', voix: 'en-GB',
      lecons: [
        { titre: 'Bonjour !', emoji: '👋', mots: [['bonjour', 'hello'], ['au revoir', 'goodbye'], ['merci', 'thank you'], ['oui', 'yes'], ['non', 'no'], ["s'il te plaît", 'please'], ['ami', 'friend'], ['bonne nuit', 'good night']] },
        { titre: 'Les couleurs', emoji: '🎨', mots: [['rouge', 'red'], ['bleu', 'blue'], ['vert', 'green'], ['jaune', 'yellow'], ['noir', 'black'], ['blanc', 'white'], ['rose', 'pink'], ['orange', 'orange']] },
        { titre: 'Les animaux', emoji: '🐶', mots: [['chien', 'dog'], ['chat', 'cat'], ['oiseau', 'bird'], ['poisson', 'fish'], ['cheval', 'horse'], ['vache', 'cow'], ['lapin', 'rabbit'], ['souris', 'mouse']] },
        { titre: 'Les nombres', emoji: '🔢', mots: [['un', 'one'], ['deux', 'two'], ['trois', 'three'], ['quatre', 'four'], ['cinq', 'five'], ['six', 'six'], ['sept', 'seven'], ['dix', 'ten']] },
        { titre: 'La famille', emoji: '👨‍👩‍👧', mots: [['mère', 'mother'], ['père', 'father'], ['frère', 'brother'], ['sœur', 'sister'], ['grand-mère', 'grandmother'], ['grand-père', 'grandfather'], ['bébé', 'baby'], ['famille', 'family']] },
        { titre: 'La nourriture', emoji: '🍎', mots: [['pomme', 'apple'], ['pain', 'bread'], ['eau', 'water'], ['lait', 'milk'], ['fromage', 'cheese'], ['œuf', 'egg'], ['gâteau', 'cake'], ['banane', 'banana']] },
      ],
    },
    es: {
      nom: 'Espagnol', drapeau: '🇪🇸', voix: 'es-ES',
      lecons: [
        { titre: 'Bonjour !', emoji: '👋', mots: [['bonjour', 'hola'], ['au revoir', 'adiós'], ['merci', 'gracias'], ['oui', 'sí'], ['non', 'no'], ["s'il te plaît", 'por favor'], ['ami', 'amigo'], ['bonne nuit', 'buenas noches']] },
        { titre: 'Les couleurs', emoji: '🎨', mots: [['rouge', 'rojo'], ['bleu', 'azul'], ['vert', 'verde'], ['jaune', 'amarillo'], ['noir', 'negro'], ['blanc', 'blanco'], ['rose', 'rosa'], ['orange', 'naranja']] },
        { titre: 'Les animaux', emoji: '🐶', mots: [['chien', 'perro'], ['chat', 'gato'], ['oiseau', 'pájaro'], ['poisson', 'pez'], ['cheval', 'caballo'], ['vache', 'vaca'], ['lapin', 'conejo'], ['souris', 'ratón']] },
        { titre: 'Les nombres', emoji: '🔢', mots: [['un', 'uno'], ['deux', 'dos'], ['trois', 'tres'], ['quatre', 'cuatro'], ['cinq', 'cinco'], ['six', 'seis'], ['sept', 'siete'], ['dix', 'diez']] },
        { titre: 'La famille', emoji: '👨‍👩‍👧', mots: [['mère', 'madre'], ['père', 'padre'], ['frère', 'hermano'], ['sœur', 'hermana'], ['grand-mère', 'abuela'], ['grand-père', 'abuelo'], ['bébé', 'bebé'], ['famille', 'familia']] },
        { titre: 'La nourriture', emoji: '🍎', mots: [['pomme', 'manzana'], ['pain', 'pan'], ['eau', 'agua'], ['lait', 'leche'], ['fromage', 'queso'], ['œuf', 'huevo'], ['gâteau', 'pastel'], ['banane', 'plátano']] },
      ],
    },
    de: {
      nom: 'Allemand', drapeau: '🇩🇪', voix: 'de-DE',
      lecons: [
        { titre: 'Bonjour !', emoji: '👋', mots: [['bonjour', 'hallo'], ['au revoir', 'tschüss'], ['merci', 'danke'], ['oui', 'ja'], ['non', 'nein'], ["s'il te plaît", 'bitte'], ['ami', 'Freund'], ['bonne nuit', 'gute Nacht']] },
        { titre: 'Les couleurs', emoji: '🎨', mots: [['rouge', 'rot'], ['bleu', 'blau'], ['vert', 'grün'], ['jaune', 'gelb'], ['noir', 'schwarz'], ['blanc', 'weiß'], ['rose', 'rosa'], ['orange', 'orange']] },
        { titre: 'Les animaux', emoji: '🐶', mots: [['chien', 'Hund'], ['chat', 'Katze'], ['oiseau', 'Vogel'], ['poisson', 'Fisch'], ['cheval', 'Pferd'], ['vache', 'Kuh'], ['lapin', 'Hase'], ['souris', 'Maus']] },
        { titre: 'Les nombres', emoji: '🔢', mots: [['un', 'eins'], ['deux', 'zwei'], ['trois', 'drei'], ['quatre', 'vier'], ['cinq', 'fünf'], ['six', 'sechs'], ['sept', 'sieben'], ['dix', 'zehn']] },
        { titre: 'La famille', emoji: '👨‍👩‍👧', mots: [['mère', 'Mutter'], ['père', 'Vater'], ['frère', 'Bruder'], ['sœur', 'Schwester'], ['grand-mère', 'Oma'], ['grand-père', 'Opa'], ['bébé', 'Baby'], ['famille', 'Familie']] },
        { titre: 'La nourriture', emoji: '🍎', mots: [['pomme', 'Apfel'], ['pain', 'Brot'], ['eau', 'Wasser'], ['lait', 'Milch'], ['fromage', 'Käse'], ['œuf', 'Ei'], ['gâteau', 'Kuchen'], ['banane', 'Banane']] },
      ],
    },
    it: {
      nom: 'Italien', drapeau: '🇮🇹', voix: 'it-IT',
      lecons: [
        { titre: 'Bonjour !', emoji: '👋', mots: [['bonjour', 'ciao'], ['au revoir', 'arrivederci'], ['merci', 'grazie'], ['oui', 'sì'], ['non', 'no'], ["s'il te plaît", 'per favore'], ['ami', 'amico'], ['bonne nuit', 'buonanotte']] },
        { titre: 'Les couleurs', emoji: '🎨', mots: [['rouge', 'rosso'], ['bleu', 'blu'], ['vert', 'verde'], ['jaune', 'giallo'], ['noir', 'nero'], ['blanc', 'bianco'], ['rose', 'rosa'], ['orange', 'arancione']] },
        { titre: 'Les animaux', emoji: '🐶', mots: [['chien', 'cane'], ['chat', 'gatto'], ['oiseau', 'uccello'], ['poisson', 'pesce'], ['cheval', 'cavallo'], ['vache', 'mucca'], ['lapin', 'coniglio'], ['souris', 'topo']] },
        { titre: 'Les nombres', emoji: '🔢', mots: [['un', 'uno'], ['deux', 'due'], ['trois', 'tre'], ['quatre', 'quattro'], ['cinq', 'cinque'], ['six', 'sei'], ['sept', 'sette'], ['dix', 'dieci']] },
        { titre: 'La famille', emoji: '👨‍👩‍👧', mots: [['mère', 'madre'], ['père', 'padre'], ['frère', 'fratello'], ['sœur', 'sorella'], ['grand-mère', 'nonna'], ['grand-père', 'nonno'], ['bébé', 'bambino'], ['famille', 'famiglia']] },
        { titre: 'La nourriture', emoji: '🍎', mots: [['pomme', 'mela'], ['pain', 'pane'], ['eau', 'acqua'], ['lait', 'latte'], ['fromage', 'formaggio'], ['œuf', 'uovo'], ['gâteau', 'torta'], ['banane', 'banana']] },
      ],
    },
  };
})(typeof window !== 'undefined' ? window : globalThis);
