
function tesYa(satu){
    var tampungDataSatu = '';
    var tampungDataDua = '';
    for(var i=0; i<satu.length; i++){
       if (satu[i] === '*'){
        var operator = satu[i]
       }else if(!operator){
        tampungDataSatu+=satu[i]
        }else{
               tampungDataDua+=satu[i]
       }
    }
    result = 0
    switch(operator){
        case '*' : {result = tampungDataSatu * tampungDataDua;break;}
    }
    return result

//    return satu;
}


console.log(tesYa('102*3'));
console.log('Hello world')