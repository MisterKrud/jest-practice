const capitalise = require('./capitalise.js')

test('Capitalises first letter of word', () => {
    expect(capitalise('word')).toBe('Word');
});