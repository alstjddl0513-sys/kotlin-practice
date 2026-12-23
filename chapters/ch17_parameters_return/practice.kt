// ==========================================================
// Chapter 17. 매개변수와 반환값 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch17_parameters_return/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 매개변수가 있는 함수 (main 바깥) -----
// fun greet(name: String) {
//     println("안녕하세요, ${name}님!")
// }


// ----- [따라 쓰기 2] 매개변수 여러 개 (main 바깥) -----
// fun printInfo(name: String, age: Int) {
//     println("${name}님은 ${age}살입니다.")
// }


// ----- [따라 쓰기 3] 반환값이 있는 함수 (main 바깥) -----
// fun add(a: Int, b: Int): Int {
//     return a + b
// }


// ----- [따라 쓰기 4] return 은 함수를 즉시 끝내요 (main 바깥) -----
// fun checkAge(age: Int): String {
//     if (age >= 19) {
//         return "성인"
//     }
//     return "미성년자"
// }


// ----- [따라 쓰기 6] Boolean 을 돌려주는 함수 (main 바깥) -----
// fun isAdult(age: Int): Boolean {
//     return age >= 19
// }


// ----- [따라 쓰기 7] 매개변수를 var 에 옮겨 담기 (main 바깥) -----
// fun countDown(start: Int) {
//     var n = start
//     while (n > 0) {
//         print("$n ")
//         n--
//     }
//     println("끝!")
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 5] 위에서 만든 함수들 호출하기 (main 안) -----
    // greet("민수")
    // greet("영희")
    // printInfo("민수", 20)
    // val result = add(3, 5)
    // println(result)
    // println(add(10, 20))
    // println(add(3, 5) * 2)
    // println(checkAge(25))
    // println(checkAge(12))


    // ----- [따라 쓰기 8] Boolean 함수를 if 에 바로 쓰기 (main 안) -----
    // if (isAdult(25)) {
    //     println("입장하세요.")
    // }
    // if (!isAdult(15)) {
    //     println("보호자와 함께 오세요.")
    // }
    // countDown(3)


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] 정수 n 을 받아서 n * n 을 돌려주는 square 함수를 만들고,
    //          square(5), square(12) 를 출력해 보세요.


    // [연습 2] 정수를 받아서 짝수면 true, 홀수면 false 를 돌려주는 isEven 함수를 만들어 보세요.
    //          반환 자료형은 Boolean 이에요.


    // [연습 3] 두 정수를 받아서 큰 수를 돌려주는 maxOf2 함수를 만들어 보세요.


    // [연습 4] 반지름(Double)을 받아서 원의 넓이(반지름 × 반지름 × 3.14)를 돌려주는
    //          circleArea 함수를 만들고, 반지름 2.0 일 때 넓이를 출력해 보세요.


    // [연습 5] 점수를 받아서 "A", "B", "C", "F" 를 돌려주는 getGrade 함수를 만들고,
    //          점수를 입력받아 학점을 출력해 보세요.


    // [연습 6] (도전) add 와 square 를 함께 써서 (2 + 3) 의 제곱을 출력해 보세요.
    //          힌트: square(add(2, 3))
    //          add 는 따라 쓰기 3에서 이미 만들었으니 다시 만들지 마세요. (같은 이름의 함수를 두 번 만들면 에러!)


    // [연습 7] 몸무게(kg, Double)와 키(m, Double)를 받아서 BMI(몸무게 ÷ (키 × 키))를 돌려주는
    //          bmi 함수를 만들고, bmi(65.0, 1.70) 을 소수점 첫째 자리까지 출력해 보세요. (정답: 22.5)


    // [연습 8] 나이를 입력받아서, 따라 쓰기 6의 isAdult 를 if 조건에 넣어
    //          "입장하세요." 또는 "보호자와 함께 오세요." 를 출력해 보세요.


    // [연습 9] 아래 함수에는 에러가 2개 있어요. 주석을 풀고(main 바깥, 위쪽 "함수 만드는 곳"으로 옮기고)
    //          에러 메시지를 읽은 다음, 두 배 값을 돌려주도록 고쳐 보세요.
    // fun doubleIt(n: Int): Int {
    //     n = n * 2
    // }


}
