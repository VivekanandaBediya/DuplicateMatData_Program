const xlsx = require("xlsx")
const workbook = xlsx.readFile("./data/EXPORT(3110_materials).XLSX")
const sheet = workbook.Sheets[workbook.SheetNames[0]]
const jsonData = xlsx.utils.sheet_to_json(sheet)

const matData = jsonData.map(data => data.Material)


const matFreqObjData = {}
const dupMatArr = []

// Find the matFreqObjData
function matFreqFunction(matData){
    for(let value of matData){
        matFreqObjData[value] = (matFreqObjData[value]||0)+1; 
    }
    return matFreqObjData;
}

// console.log(matFreqFunction(matData))
matFreqFunction(matData) //calling the function
console.log(matFreqObjData)

// Find dupMatArr - collect duplicate materials
function dupCollectionMatFunction(matFreqObjData){
    for(let key in matFreqObjData){
        if(matFreqObjData[key] > 1){
            dupMatArr.push(key)
        }
    }
    return dupMatArr;
}

dupCollectionMatFunction(matFreqObjData) //calling 
console.log("Collection of duplicate Materials : ",dupMatArr)


