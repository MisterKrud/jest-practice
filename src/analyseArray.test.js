const analyseArray = require("./analyseArray");

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([1,9,3,4,2,6])).toEqual([4,1,9,6])
});

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([1,8,3,4,2,6])).toEqual([4,1,8,6])
})