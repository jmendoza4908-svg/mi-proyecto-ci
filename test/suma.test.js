const { suma, saludo } = require('../src/suma');
test('suma 2 + 3 = 5', () => expect(suma(2, 3)).toBe(5));
test('saludo devuelve el texto correcto', () => expect(saludo('Ana')).toBe('Hola, Ana'));