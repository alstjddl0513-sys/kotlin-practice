// ==========================================================
// Chapter 18. 기본 인자와 이름 붙인 인자 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch18_default_named_args/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 기본 인자 (main 바깥) -----
// fun greet(name: String = "방문자") {
//     println("안녕하세요, ${name}님!")
// }


// ----- [따라 쓰기 2] 기본 인자 여러 개 (main 바깥) -----
// fun orderCoffee(menu: String, size: String = "보통", shots: Int = 1) {
//     println("$menu / 사이즈: $size / 샷: ${shots}개")
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 3] 기본 인자 사용하기 (main 안) -----
    // greet("민수")
    // greet()
    // orderCoffee("아메리카노")
    // orderCoffee("라떼", "큰")
    // orderCoffee("아메리카노", "작은", 2)


    // ----- [따라 쓰기 4] 이름 붙인 인자 (main 안) -----
    // orderCoffee("아메리카노", shots = 2)
    // orderCoffee(shots = 3, menu = "라떼", size = "큰")


    // ----- [따라 쓰기 5] 앞은 순서대로, 뒤는 이름으로 (main 안) -----
    // orderCoffee("라떼", "큰", shots = 3)


    // ----- [따라 쓰기 6] 코틀린 함수의 기본값 (main 안) -----
    // println("Kotlin".equals("kotlin"))
    // println("Kotlin".equals("kotlin", ignoreCase = true))


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] name 의 기본값은 "친구", times 의 기본값은 1 인 sayHi 함수를 만드세요.
    //          "안녕, ○○!" 를 times 번 출력해요.
    //          sayHi(), sayHi("민수"), sayHi("영희", 3), sayHi(times = 2) 를 호출해 보세요.


    // [연습 2] base 를 exponent 번 곱한 값을 돌려주는 power 함수를 만드세요.
    //          exponent 의 기본값은 2 예요. power(5) → 25, power(2, 10) → 1024
    //          힌트: var result = 1 에서 시작해서 반복문으로 곱해요.


    // [연습 3] orderPizza(flavor, size = "M", extraCheese = false) 함수를 만들고
    //          이름 붙인 인자를 써서 "포테이토 피자, M 사이즈, 치즈 추가" 를 주문해 보세요.


    // [연습 4] 글자 char(기본 "-")를 length(기본 20)번 출력하는 printLine 함수를 만들고
    //          printLine(), printLine("="), printLine(length = 5) 를 호출해 보세요.


    // [연습 5] setAlarm(hour, minute = 0, everyDay = false) 함수를 만들고
    //          "7시 30분 알람 (한 번)" 처럼 출력해 보세요.
    //          setAlarm(7), setAlarm(7, 30), setAlarm(6, everyDay = true) 를 호출해 보세요.


    // [연습 6] 가격과 할인율(rate, 기본 10)을 받아서 할인된 가격을 돌려주는 salePrice 함수를 만드세요.
    //          salePrice(20000) → 18000, salePrice(20000, 15) → 17000
    //          힌트: price * (100 - rate) / 100


    // [연습 7] 아래 코드는 에러가 나요. 주석을 풀고(함수는 main 바깥, 위쪽 "함수 만드는 곳"으로 옮기고) 이유를 찾은 뒤,
    //          매개변수 순서를 바꿔서 makeSandwich("햄") 이 동작하게 고쳐 보세요.
    // fun makeSandwich(bread: String = "식빵", filling: String) {
    //     println("$bread + $filling 샌드위치")
    // }
    // makeSandwich("햄")


}
