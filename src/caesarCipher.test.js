//a-z = 97-122
//A-Z = 65 -90
const cipher = require('./caesarCipher');

test('Shifts letters in string by 1', ()=>{
    expect(cipher('abc', 1)).toBe('bcd')
});

test('Shifts letters in string by 1', () =>{
    expect(cipher('name', 1)).toBe('obnf')
});

test('Shifts letters in string by 3, resetting to "a" after "z"', ()=>{
    expect(cipher('xyz', 3)).toBe('abc')
});

test('Shifts capital and lowercase letters by 4', () =>{
    expect(cipher('Name', 4)).toBe('Reqi');
});

test('Shifts letters in string by 3, resetting to "a" or "A" after "z" or "Z" respectively', ()=>{
    expect(cipher('Xylophone', 3)).toBe('Aborskrqh')
});
