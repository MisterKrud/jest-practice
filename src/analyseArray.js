const analyseArray = (arr) =>{
    const resultArray = []
    resultArray.push(Math.floor((arr.reduce((total, num) => total +num)/arr.length)));
    resultArray.push(Math.min(...arr), Math.max(...arr), arr.length);
    return resultArray

};

module.exports = analyseArray;