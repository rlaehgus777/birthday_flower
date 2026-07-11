let user_birthday = document.querySelector('.user_birthday');
let active = document.querySelector('.active');
console.log(user_birthday, active); //오류검사
active.style.display='none'
function clickToTxtbox(){
    user_birthday.style.display='none';
    active.style.display='block';
}
let birthday_result_btn = document.querySelector('#birthday_result_btn');
let result = document.querySelector('.result');
let active_bg = document.querySelector('.active_bg');
console.log(birthday_result_btn, result, active_bg);
result.style.display='none';
active_bg.style.display='none';
function showResult(){
    result.style.display='flex';
    active_bg.style.display='block';
}
function hideResult(){
    result.style.display='none';
    active_bg.style.display='none';
}
function firstTextField(){
    user_birthday.style.display='block';
    active.style.display='none';
}