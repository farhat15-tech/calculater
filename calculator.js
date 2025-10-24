let string = document.querySelector('.input');
let buttons = document.querySelectorAll('button');
let buttonsArray = Array.from(buttons);
let str = "";
buttonsArray.forEach((btn)=>{
    btn.addEventListener('click',(event)=>{

        if(event.target.innerHTML == 'DEL'){
            str = str.substring(0, str.length-1);
             string.value = str;

        }else if(event.target.innerHTML == 'AC'){
            str = '';
            string.value = str;

        }else if(event.target.innerHTML == '='){
            str = eval(str);
            string.value = str
        }else{
            str += event.target.innerHTML;
        string.value = str;
        }
        
    })
})