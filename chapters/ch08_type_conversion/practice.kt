// ==========================================================
// Chapter 08. 형 변환 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch08_type_conversion/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] 문자열 → 숫자 -----
    // val text = "20"
    // val number = text.toInt()
    // println(number + 1)
    // println("3.5".toDouble() + 1)


    // ----- [따라 쓰기 2] 숫자 → 문자열 -----
    // val score = 100
    // val scoreText = score.toString()
    // println(scoreText + "점")


    // ----- [따라 쓰기 3] 정수 ↔ 실수 -----
    // println(7.toDouble())
    // println(3.9.toInt())
    // val total = 175
    // val count = 2
    // println(total / count)
    // println(total.toDouble() / count)


    // ----- [따라 쓰기 4] 숫자 입력받아 계산하기 -----
    // print("나이를 입력하세요: ")
    // val age = readln().toInt()
    // println("내년에는 ${age + 1}살이에요.")


    // ==================== 연습 문제 ====================

    // [연습 1] 숫자 두 개를 입력받아서 "3 + 5 = 8" 처럼 합을 출력해 보세요.


    // [연습 2] 태어난 해를 입력받아서 2026년의 나이를 계산해 출력해 보세요.
    //          (나이 = 2026 - 태어난 해)


    // [연습 3] 키를 cm 단위 실수로 입력받아서(예: 172.5) m 단위로 출력해 보세요.
    //          힌트: toDouble(), 100으로 나누기


    // [연습 4] 국어, 수학 점수를 정수로 입력받아서 평균을 소수점까지 출력해 보세요.


    // [연습 5] (실험) 따라 쓰기 4를 실행할 때 숫자 대신 "abc"를 입력해 보세요.
    //          어떤 에러가 나는지 읽어 보세요.


}
