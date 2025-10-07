const analyseArray = (arr) =>{
    const results = {
        average: Math.floor((arr.reduce((total, num) => total +num)/arr.length)),
        min: Math.min(...arr),
        max: Math.max(...arr),
        length: arr.length
    }

    return results

};

module.exports = analyseArray;