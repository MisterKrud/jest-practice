const analyseArray = require("./analyseArray");

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([1,8,3,4,2,6])).toBe([4,1,8,6])
})