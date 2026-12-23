// ==========================================================
// Chapter 31. 예외 처리 (try-catch) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch31_exception/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 예외 종류별로 잡기 (main 바깥) -----
// fun divide(aText: String, bText: String) {
//     try {
//         val a = aText.toInt()
//         val b = bText.toInt()
//         println("결과: ${a / b}")
//     } catch (e: NumberFormatException) {
//         println("숫자를 입력해 주세요.")
//     } catch (e: ArithmeticException) {
//         println("0으로 나눌 수 없어요.")
//     }
// }


// ----- [따라 쓰기 2] require 로 검사하기 (main 바깥) -----
// fun setAge(age: Int) {
//     require(age >= 0) { "나이는 0 이상이어야 해요: $age" }
//     println("나이를 ${age}살로 정했어요.")
// }


// ==================== 연습 문제: 함수·클래스 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 3] 기본 try-catch (main 안) -----
    // try {
    //     val number = "abc".toInt()
    //     println("숫자: $number")
    // } catch (e: Exception) {
    //     println("문제가 생겼어요: ${e.message}")
    // }
    // println("프로그램은 계속 실행돼요!")


    // ----- [따라 쓰기 4] 종류별로 잡기 호출 (main 안) -----
    // divide("10", "2")
    // divide("10", "abc")
    // divide("10", "0")


    // ----- [따라 쓰기 5] finally (main 안) -----
    // try {
    //     println("파일을 열었어요.")
    //     val x = 10 / 0
    //     println(x)
    // } catch (e: ArithmeticException) {
    //     println("계산 실패!")
    // } finally {
    //     println("파일을 닫았어요.")
    // }


    // ----- [따라 쓰기 6] try 식 (main 안) -----
    // val input = "abc"
    // val number = try {
    //     input.toInt()
    // } catch (e: NumberFormatException) {
    //     0
    // }
    // println(number)


    // ----- [따라 쓰기 7] require 와 예외 잡기 (main 안) -----
    // try {
    //     setAge(20)
    //     setAge(-5)
    // } catch (e: IllegalArgumentException) {
    //     println("오류: ${e.message}")
    // }


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] 두 정수를 나눈 결과를 돌려주고, 0으로 나누면 안내 후 null 을 돌려주는
    //          safeDivide(a, b): Int? 함수를 만들어 보세요.


    // [연습 2] listOf("사과", "바나나", "포도") 에서 5번을 꺼내되,
    //          try 식으로 없으면 "없음"이 되게 해 보세요.


    // [연습 3] BankAccount 클래스의 withdraw 에 require 를 두 개 넣어 보세요.
    //          출금액은 0보다 커야 하고, 잔액보다 크면 안 돼요.
    //          3000, -500, 50000 을 차례로 출금하면서 실패하면 "출금 실패: (메시지)" 를 출력하세요.


    // [연습 4] loadData(shouldFail: Boolean) 함수를 만드세요.
    //          shouldFail 이 true 면 throw Exception("서버 응답 없음") 으로 실패하고,
    //          성공하든 실패하든 finally 에서 "로딩 표시를 껐어요." 를 출력해요.


}
