// ==========================================================
// Chapter 20. 미니 프로젝트: 계산기 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// 이번 장은 단계 1 → 2 → 3 → 4 순서로 계산기를 조금씩 완성해요.
// 단계 하나를 쓸 때마다 실행해 보면서 에러가 없는지 확인하세요.
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch20_project_calculator/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 단계 1: 숫자 입력 함수 (main 바깥) -----
// fun readNumber(message: String): Double {
//     print(message)
//     return readln().toDouble()
// }


// ----- [따라 쓰기 2] 단계 2: 연산자 입력 함수 (main 바깥) -----
// fun readOperator(): String {
//     print("연산자 (+, -, *, /): ")
//     return readln()
// }


// ----- [따라 쓰기 3] 단계 3: 계산 함수 (main 바깥) -----
// fun calculate(a: Double, op: String, b: Double): Double {
//     return when (op) {
//         "+" -> a + b
//         "-" -> a - b
//         "*" -> a * b
//         "/" -> a / b
//         else -> 0.0
//     }
// }


// ----- [따라 쓰기 5] 더 다듬기: 결과를 깔끔하게 (main 바깥) -----
// fun formatResult(x: Double): String {
//     return if (x % 1.0 == 0.0) {
//         x.toInt().toString()
//     } else {
//         "%.2f".format(x)
//     }
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 4] 단계 4: main 에서 조립하기 (main 안) -----
    // println("===== 코틀린 계산기 =====")
    //
    // while (true) {
    //     val a = readNumber("첫 번째 숫자: ")
    //     val op = readOperator()
    //     val b = readNumber("두 번째 숫자: ")
    //
    //     if (op != "+" && op != "-" && op != "*" && op != "/") {
    //         println("지원하지 않는 연산자예요!")
    //     } else if (op == "/" && b == 0.0) {
    //         println("0으로 나눌 수 없어요!")
    //     } else {
    //         val result = calculate(a, op, b)
    //         println("결과: $a $op $b = $result")
    //     }
    //
    //     print("계속할까요? (y/n): ")
    //     if (readln() == "n") {
    //         println("계산기를 종료합니다.")
    //         break
    //     }
    // }


    // ----- [따라 쓰기 6] formatResult 확인하기 (main 안) -----
    // ※ 확인이 끝나면 따라 쓰기 4의 "결과:" 출력 줄을 formatResult 를 쓰도록 직접 바꿔 보세요.
    // println(formatResult(36.0))
    // println(formatResult(10.0 / 3))
    // println(" N ".trim().lowercase() == "n")


    // ==================== 연습 문제 ====================
    // 연습 문제는 위에서 완성한 계산기 코드를 직접 고치면서 풀어요.

    // [연습 1] 나머지 연산자 % 를 추가해 보세요. 고칠 곳은 세 군데예요.
    //          ① readOperator 의 안내 문구  ② calculate 의 when  ③ main 의 연산자 검사
    //          % 도 0으로 나누면 안 되니 0 검사에도 넣어 주세요.


    // [연습 2] 계산을 몇 번 했는지 세어서, 종료할 때 "총 3번 계산했어요." 처럼 출력해 보세요.
    //          힌트: while 바깥에 var count = 0


    // [연습 3] 연산자가 올바른지 검사하는 isValidOperator(op) 한 줄 함수를 만들고,
    //          main 의 긴 조건을 if (!isValidOperator(op)) 로 바꿔 보세요.


    // [연습 4] (도전) 이전 결과에 이어서 계속 계산하는 계산기를 만들어 보세요.
    //          시작 숫자를 하나 입력받고, 그다음부터는 연산자와 숫자만 입력받아요.
    //          연산자에 q 를 입력하면 최종 결과를 출력하고 끝내요.
    //          예) 10 → + 5 → 15.0 → * 2 → 30.0 → q → 최종 결과: 30.0


    // [연습 5] 따라 쓰기 4의 결과 출력 줄을 formatResult 를 쓰도록 바꿔서
    //          12 * 3 이 "결과: 12 * 3 = 36" 으로, 10 / 3 이 "결과: 10 / 3 = 3.33" 으로 나오게 해 보세요.


    // [연습 6] 거듭제곱 연산자 ^ 를 추가해 보세요. (2 ^ 10 = 1024)
    //          ① base 를 exponent 번 곱하는 power(base: Double, exponent: Int) 함수를 만들고
    //          ② calculate 의 when 에 "^" -> power(a, b.toInt()) 를 넣고
    //          ③ 안내 문구와 연산자 검사에도 ^ 를 추가해요.


    // [연습 7] "계속할까요?" 에 N, " n " 처럼 입력해도 종료되도록
    //          wantsToQuit(answer) 한 줄 함수를 만들어서 main 에 적용해 보세요.
    //          힌트: answer.trim().lowercase() == "n"


}
