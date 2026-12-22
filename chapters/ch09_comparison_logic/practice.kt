// ==========================================================
// Chapter 09. 비교 연산자와 논리 연산자 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch09_comparison_logic/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] 비교 연산자 -----
    // println(5 == 5)
    // println(5 != 3)
    // println(5 > 3)
    // println(5 < 3)
    // println(5 >= 5)
    // println(3 <= 2)


    // ----- [따라 쓰기 2] 비교 결과를 변수에 저장 -----
    // val score = 85
    // val isPassed = score >= 60
    // println(isPassed)
    // val password = "1234"
    // println(password == "1234")


    // ----- [따라 쓰기 3] 논리 연산자 -----
    // val age = 25
    // val hasTicket = true
    // println(age >= 19 && hasTicket)
    // val isWeekend = false
    // val isHoliday = true
    // println(isWeekend || isHoliday)
    // val isRaining = false
    // println(!isRaining)


    // ----- [따라 쓰기 4] 범위 조건 -----
    // val myScore = 85
    // println(myScore >= 80 && myScore < 90)


    // ==================== 연습 문제 ====================

    // [연습 1] a = 10, b = 20 을 만들고 아래 네 가지를 출력해 보세요.
    //          a 와 b 가 같은가 / 다른가 / a 가 b 보다 작은가 / a 가 10 이상인가


    // [연습 2] 숫자를 입력받아서 짝수인지 true/false 로 출력해 보세요.
    //          힌트: 짝수는 2로 나눈 나머지가 0


    // [연습 3] 놀이기구는 키 130 이상 "그리고" 나이 8살 이상이어야 탈 수 있어요.
    //          height = 135, age = 9 일 때 탈 수 있는지 출력해 보세요.


    // [연습 4] 65세 이상 "또는" 학생이면 할인을 받아요.
    //          age = 70, isStudent = false 일 때 할인 대상인지 출력해 보세요.


    // [연습 5] 정답 비밀번호는 "1234" 예요. input = "0000" 일 때
    //          비밀번호가 틀렸는지(!=) 출력하고, ! 를 써서 맞았는지도 출력해 보세요.


}
