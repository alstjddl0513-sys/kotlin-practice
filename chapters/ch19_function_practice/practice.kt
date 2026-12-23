// ==========================================================
// Chapter 19. 한 줄 함수와 함수 나눠 쓰기 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch19_function_practice/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 한 줄 함수 (main 바깥) -----
// fun square(n: Int) = n * n
// fun isEven(n: Int) = n % 2 == 0
// fun maxOf2(a: Int, b: Int) = if (a > b) a else b


// ----- [따라 쓰기 2] 성적 프로그램을 함수로 나누기 (main 바깥) -----
// fun readScore(subject: String): Int {
//     print("$subject 점수: ")
//     return readln().toInt()
// }
//
// fun average(a: Int, b: Int, c: Int) = (a + b + c) / 3.0
//
// fun grade(avg: Double) = when {
//     avg >= 90 -> "A"
//     avg >= 80 -> "B"
//     avg >= 70 -> "C"
//     else -> "F"
// }


// ----- [따라 쓰기 5] 오버로딩 (main 바깥) -----
// fun area(side: Int) = side * side
// fun area(width: Int, height: Int) = width * height


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 3] 한 줄 함수 호출하기 (main 안) -----
    // println(square(4))
    // println(isEven(7))
    // println(maxOf2(3, 8))


    // ----- [따라 쓰기 4] 나눠 쓴 함수로 성적 프로그램 실행 (main 안) -----
    // val korean = readScore("국어")
    // val english = readScore("영어")
    // val math = readScore("수학")
    // val avg = average(korean, english, math)
    // println("평균: $avg")
    // println("학점: ${grade(avg)}")


    // ----- [따라 쓰기 6] 오버로딩된 함수 호출하기 (main 안) -----
    // println(area(4))
    // println(area(3, 5))


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] 아래 세 함수를 한 줄 함수로 만들고 호출해 보세요.
    //          cube(n): n 의 세제곱 / isPositive(n): 양수인지 / absolute(n): 절댓값 (음수면 -n)


    // [연습 2] 섭씨(Double)를 받아 화씨를 돌려주는 toFahrenheit 한 줄 함수를 만드세요.
    //          화씨 = 섭씨 × 1.8 + 32   →  0.0 은 32.0, 100.0 은 212.0


    // [연습 3] 아래 코드는 스코프 에러가 나요. 주석을 풀고(함수는 main 바깥으로 옮기고) 고쳐 보세요.
    //          힌트: calculateTotal 이 값을 return 하게 바꿔요.
    // fun calculateTotal() {
    //     val total = 3000 * 4
    // }
    // calculateTotal()
    // println(total)


    // [연습 4] 가격과 수량을 입력받아 영수증을 출력하는 프로그램을 함수로 나눠서 만들어 보세요.
    //          - readNumber(message): 안내 문구를 출력하고 숫자를 입력받아 돌려줌
    //          - totalPrice(price, count): 합계를 돌려줌
    //          - discount(total): 합계가 50000원 이상이면 10% 할인 금액, 아니면 0
    //          - printReceipt(total, discountAmount): 합계, 할인, 결제 금액 출력


    // [연습 5] 따라 쓰기 1의 isEven, square 를 재사용해서 두 함수를 한 줄 함수로 만드세요.
    //          isOdd(n): 홀수인지 (isEven 을 뒤집기) / sumOfSquares(a, b): a 의 제곱 + b 의 제곱
    //          isOdd(7) → true, sumOfSquares(3, 4) → 25


    // [연습 6] 따라 쓰기 5의 area 두 개에 더해서, 반지름(Double)을 받아 원의 넓이를 돌려주는
    //          area(radius: Double) 를 하나 더 만들고 area(2.0) 을 출력해 보세요. (정답: 12.56)


    // [연습 7] 한 단을 출력하는 printDan(dan) 함수와, from 단부터 to 단까지 printDan 을 부르는
    //          printTable(from, to) 함수를 만들고, printTable(2, 3) 을 호출해 보세요.


}
