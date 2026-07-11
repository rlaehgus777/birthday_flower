* script 구성이 전반적으로 헷갈렸다.
    * todolist에 적용한 script 파일을 참고하여 만들었다.
* 과제 조건중 인풋박스 클릭시 기본값으로 12가 나오는게 조건이였는데 value값을 어디에 주어야할지 헷갈렸다.
    * id를 class로 바꾸어 active로 class를 하나 더만들어 active에 value를 적용했다.
* sript 구성완료 후 테스트 돌렸을때 결과화면에 css가 깨지는 현상이 발생하였다.
    * result.style.display=' ' 의 값을 block으로 적었는데 css에선 flex를 적용했기에 flex로 적용 후 깨짐 현상 해결하였다.