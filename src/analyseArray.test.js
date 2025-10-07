const analyseArray = require("./analyseArray");

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([1,9,3,4,2,6])).toEqual({"average": 4, "length": 6, "max": 9, "min": 1})
});

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([1,8,3,4,2,6])).toEqual({"average": 4, "length": 6, "max": 8, "min": 1})
})

test('Provdes average, min, max and length of array', ()=>{
    expect(analyseArray([12, 99, 104, 43, 2, 0, 21, 505, 216, 318, 1])).toEqual({"average": 120, "length": 11, "max": 505, "min": 0})
})