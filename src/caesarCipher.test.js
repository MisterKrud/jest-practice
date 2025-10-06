//a-z = 97-122
//A-Z = 65 -90
const cipher = require('./caesarCipher');

test('Shifts letters in string', ()=>{
    expect(cipher('abc')).toBe('bcd')
})