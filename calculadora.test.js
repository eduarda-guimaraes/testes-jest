const { somar, subtrair, multiplicar, dividir, porcentagem } = require('./calculadora');

test('deve somar dois números corretamente', () => {
  expect(somar(5, 3)).toBe(8);
});

test('deve somar dois números (negativos) corretamente', () => {
  expect(somar(-3, -20)).toBe(-23);
});

test('deve somar dois números (undefined) corretamente', () => {
  expect(somar(5, 'a')).toBe(undefined);
});

test('deve subtrair dois números corretamente', () => {
  expect(subtrair(10, 4)).toBe(6);
});

test('deve subtrair dois números (negativos) corretamente', () => {
  expect(subtrair(-14, -4)).toBe(-10);
});

test('deve multiplicar dois números corretamente', () => {
  expect(multiplicar(4, 3)).toBe(12);
});

test('deve multiplicar dois números (negativos) corretamente', () => {
  expect(multiplicar(-4, -3)).toBe(12);
});

test('deve dividir dois números corretamente', () => {
  expect(dividir(9, 3)).toBe(3);
});

test('deve dividir dois números (negativos) corretamente', () => {
  expect(dividir(-9, -3)).toBe(3);
});

test('deve mostrar a porcentagem', () => {
    expect(porcentagem(2, 5)).toBe(40);
});

test('deve mostrar a porcentagem (negativa)', () => {
    expect(porcentagem(-2, -5)).toBe(40);
});

test('deve mostrar a porcentagem (undefined)', () => {
    expect(porcentagem(-2, 0)).toBe(null);
});

test('deve lançar erro ao dividir por zero', () => {
  expect(() => dividir(10, 0)).toThrow('Divisor não pode ser zero');
});

