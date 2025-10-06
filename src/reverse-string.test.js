const reverseString = require('./reverse-string')

test('Reverses given string', ()=>{
    expect(reverseString('Hello')).toBe('olleH')
})


test('Reverses given string', ()=>{
    expect(reverseString('Bruce')).toBe('ecurB')
})