const calculator = require ("./calculator.js")

const calc = calculator()

test('Adds two numbers', () => {
    expect(calc.add(9, 3)).toEqual(12)
});

test('Subtracts second number from first', () =>{
    expect(calc.subtract(9,3)).toBe(6)
});

test('Multiplies two numbers together', () => {
    expect(calc.multiply(9,3)).toBe(27);
});

test('Divides first number by second number', () => {
    expect(calc.divide(9,3)).toBe(3)
});

test('Adds two decimal numbers', () => {
    expect(calc.add(9.65, 3.2)).toBeCloseTo(12.85)
});


test('Divides first number by second number, with decimal result', () => {
    expect(calc.divide(9,7)).toBeCloseTo(1.2857, 4)
});