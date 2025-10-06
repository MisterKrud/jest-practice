const reverseString = require('./reverse-string')

test('Reverses given string', ()=>{
    expect(reverseString('Hello')).toBe('olleH')
})