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
// 자바스크립트에서 display=none으로 숨겼다가 특정이벤트에 따라 다시 보이고 싶을때
// 무조건 block을 쓰는게 아닌 그 선택자가 원래 가지고 있는 display 속성으로 되돌리기
//display:flex가 선택자에 원래 있었다면 자바스크립트도 display=flex;
//display가 선택자에 없엇다면? 원래 태그 고유속성에 따라 display=block 또는 display=inline;
function hideResult(){
    result.style.display='none';
    active_bg.style.display='none';
}
function firstTextField(){
    user_birthday.style.display='block';
    active.style.display='none';
}