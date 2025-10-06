const capitalise = (word) =>{
const splitWord = word.split('');
const firstLetter = splitWord[0].toUpperCase();
splitWord[0]=firstLetter;
return splitWord.join('')
    
};

module.exports = capitalise