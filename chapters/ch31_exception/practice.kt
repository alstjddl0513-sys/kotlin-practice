// ==========================================================
// Chapter 31. 예외 처리 (try-catch) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 연습 7은 입력을 받으므로 꼭 터미널에서 실행하세요.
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


// ----- [따라 쓰기 8] 예외가 함수를 거슬러 올라가요 (main 바깥) -----
// fun parseAge(text: String): Int {
//     return text.toInt()
// }
//
// fun registerUser(name: String, ageText: String) {
//     val age = parseAge(ageText)
//     println("$name 님(${age}살) 가입 완료")
// }


// ----- [따라 쓰기 9] 나만의 예외 (main 바깥) -----
// class NotEnoughMoneyException(message: String) : Exception(message)
//
// fun buy(item: String, price: Int, money: Int): Int {
//     if (money < price) {
//         throw NotEnoughMoneyException("$item 사기에 ${price - money}원 부족해요.")
//     }
//     println("$item 구매 완료!")
//     return money - price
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


    // ----- [따라 쓰기 10] 위쪽에서 잡기, 나만의 예외, 다시 시도하기 (main 안) -----
    // try {
    //     registerUser("민수", "20")
    //     registerUser("영희", "스물")
    //     println("모두 가입 완료!")
    // } catch (e: NumberFormatException) {
    //     println("가입 실패: ${e.message}")
    // }
    //
    // try {
    //     var money = 5000
    //     money = buy("김밥", 3000, money)
    //     money = buy("라면", 4000, money)
    //     println("남은 돈: $money")
    // } catch (e: NotEnoughMoneyException) {
    //     println("구매 실패: ${e.message}")
    // }
    //
    // val inputs = listOf("abc", "12x", "25")
    // var savedAge = 0
    // for (text in inputs) {
    //     try {
    //         savedAge = text.toInt()
    //         println("입력 성공: $savedAge")
    //         break
    //     } catch (e: NumberFormatException) {
    //         println("'$text'는 숫자가 아니에요. 다시 입력해 주세요.")
    //     }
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


    // [연습 5] class InvalidScoreException(message: String) : Exception(message) 를 만들고,
    //          0~100 밖의 점수면 이 예외를 던지는 checkScore(score) 를 만드세요.
    //          listOf(85, 120, -3, 70) 을 돌면서 실패하면 "저장 실패 → (메시지)" 를 출력해요.


    // [연습 6] step1 → step2 → step3 순서로 부르고, step3 에서 throw, step1 에서만 catch 하는
    //          세 함수를 만들어 보세요. 실행하기 전에 출력 순서를 먼저 종이에 적어 보고 비교해요.
    //          (각 함수는 "stepN 시작" 을 출력하고, step2 는 마지막에 "step2 끝" 도 출력해요.)


    // [연습 7] (도전) 양수를 입력할 때까지 계속 묻는 readPositiveNumber(): Int 를 만들어 보세요.
    //          숫자가 아니면 "숫자가 아니에요!", 0 이하면 require 의 메시지를 출력하고 다시 물어요.
    //          힌트: catch (e: NumberFormatException) 을 catch (e: IllegalArgumentException) 보다 먼저!


}
