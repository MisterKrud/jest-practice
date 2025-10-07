const cipher = (str, num) =>{
    let strArray =[]
 for(let n=0 ; n<str.length; n++){
    let code = str.charCodeAt(n)
    if(code+num>122 || (code+num <97 && code+num>90 )){
        code = code-26
    }
    strArray.push(String.fromCharCode(code+num));
   }
   return strArray.join('')
}

module.exports = cipher