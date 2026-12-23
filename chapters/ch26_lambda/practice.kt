// ==========================================================
// Chapter 26. 람다 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 연습 8은 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch26_lambda/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 람다를 받는 함수 (main 바깥) -----
// fun calculate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
//     return operation(a, b)
// }


// ----- [따라 쓰기 7] 함수 참조로 넘길 함수들 (main 바깥) -----
// fun isEven(n: Int) = n % 2 == 0
//
// fun countIf(numbers: List<Int>, test: (Int) -> Boolean): Int {
//     var count = 0
//     for (n in numbers) {
//         if (test(n)) {
//             count++
//         }
//     }
//     return count
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 2] 람다 만들고 호출하기 -----
    // val double = { x: Int -> x * 2 }
    // println(double(5))
    // val add = { a: Int, b: Int -> a + b }
    // println(add(3, 4))
    // val sayHello = { println("안녕하세요!") }
    // sayHello()


    // ----- [따라 쓰기 3] 여러 줄 람다 -----
    // val describe = { score: Int ->
    //     val grade = if (score >= 60) "합격" else "불합격"
    //     "${score}점은 $grade"
    // }
    // println(describe(75))


    // ----- [따라 쓰기 4] 자료형과 it -----
    // val half: (Int) -> Int = { it / 2 }
    // println(half(10))


    // ----- [따라 쓰기 5] 람다를 함수에 넘기기 -----
    // println(calculate(10, 3, { x, y -> x + y }))
    // println(calculate(10, 3, { x, y -> x * y }))
    // println(calculate(10, 3) { x, y -> x - y })


    // ----- [따라 쓰기 6] repeat -----
    // repeat(3) {
    //     println("반복 ${it + 1}번째")
    // }


    // ----- [따라 쓰기 8] 함수 참조 -----
    // val nums = listOf(1, 2, 3, 4, 5, 6)
    // println(countIf(nums) { it % 2 == 0 })
    // println(countIf(nums, ::isEven))


    // ----- [따라 쓰기 9] 바깥 변수와 if 식으로 고르기 -----
    // var total = 0
    // repeat(4) {
    //     total += it
    // }
    // println(total)
    // val sign = "-"
    // val op: (Int, Int) -> Int = if (sign == "+") { a, b -> a + b } else { a, b -> a - b }
    // println(op(10, 3))


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] 아래 세 람다를 만들어서 호출해 보세요.
    //          square: 제곱 / greet: "안녕, ○○!" 문자열 / isAdult: 19살 이상이면 true


    // [연습 2] 자료형을 앞에 적고 it 을 써서 아래 람다를 만들어 보세요.
    //          triple: (Int) -> Int, 3배 / shout: (String) -> String, 대문자로 바꾸고 "!" 붙이기


    // [연습 3] 정수 n 과 람다 action: (Int) -> Int 를 받아서 action(n) 을 돌려주는
    //          applyToNumber 함수를 만들고, 뒤에 붙이는 람다로 호출해 보세요.
    //          applyToNumber(5) { it + 10 } → 15


    // [연습 4] repeat 와 "*".repeat(개수) 를 써서 별 삼각형(1개~5개)을 출력해 보세요.


    // [연습 5] (도전) 람다를 두 번 적용하는 applyTwice(n, action) 함수를 만들어 보세요.
    //          applyTwice(3) { it * 2 } → 12


    // [연습 6] 양수인지 확인하는 isPositive 함수를 만들고(main 바깥), 따라 쓰기 7의 countIf 에
    //          ::isPositive 로 넘겨서 listOf(3, -2, 7, 0, -5, 12) 의 양수 개수를 세어 보세요. (정답: 3)
    //          음수 개수는 람다 { it < 0 } 으로 세어 보세요. (정답: 2)


    // [연습 7] var stars = "" 를 만들고, repeat(5) 안에서 별을 하나씩 이어 붙이면서
    //          매번 stars 를 출력해 보세요. (별 삼각형이 나와요)


    // [연습 8] 기호(+, -, *)를 입력받아서 when 식으로 알맞은 람다를 골라 op 에 담고,
    //          "12 * 4 = 48" 처럼 출력해 보세요. 그 외 기호는 0 을 돌려주는 람다 { _, _ -> 0 }


}
