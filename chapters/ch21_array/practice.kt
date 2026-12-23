// ==========================================================
// Chapter 21. 배열 (Array) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch21_array/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================

fun main() {

    // ----- [따라 쓰기 1] 배열 만들고 꺼내기 -----
    // val scores = arrayOf(90, 85, 77, 68, 95)
    // println(scores[0])
    // println(scores[2])
    // println(scores.size)


    // ----- [따라 쓰기 2] 값 바꾸고 출력하기 -----
    // scores[1] = 100
    // println(scores[1])
    // println(scores.contentToString())


    // ----- [따라 쓰기 3] 반복문으로 꺼내기 -----
    // val fruits = arrayOf("사과", "바나나", "포도")
    // for (fruit in fruits) {
    //     println(fruit)
    // }
    // for (i in fruits.indices) {
    //     println("${i}번: ${fruits[i]}")
    // }


    // ----- [따라 쓰기 4] 합계와 평균 -----
    // var sum = 0
    // for (score in scores) {
    //     sum += score
    // }
    // println("합계: $sum")
    // println("평균: ${sum.toDouble() / scores.size}")


    // ----- [따라 쓰기 5] 빈칸 배열 -----
    // val numbers = IntArray(3)
    // numbers[0] = 10
    // numbers[1] = 20
    // numbers[2] = 30
    // println(numbers.contentToString())


    // ----- [따라 쓰기 6] 찾기와 거꾸로 돌기 -----
    // println(90 in scores)
    // println(scores.indexOf(77))
    // println(scores.indexOf(1000))
    // for (i in scores.size - 1 downTo 0) {
    //     print("${scores[i]} ")
    // }
    // println()


    // ----- [따라 쓰기 7] 두 배열 짝짓기 -----
    // val names = arrayOf("민수", "영희", "철수")
    // val points = arrayOf(80, 95, 70)
    // for (i in names.indices) {
    //     println("${names[i]}: ${points[i]}점")
    // }


    // ==================== 연습 문제 ====================

    // [연습 1] "월"~"일" 7개가 들어간 배열 days 를 만들고
    //          첫 번째 요일, 마지막 요일(size 를 이용), 개수를 출력해 보세요.


    // [연습 2] 점수 배열 arrayOf(80, 92, 75, 64, 88) 의 합계와 평균을 출력해 보세요.


    // [연습 3] arrayOf(34, 7, 92, 15, 61) 에서 가장 큰 값을 반복문으로 찾아 보세요.
    //          힌트: var max = numbers[0] 으로 시작해서, 더 큰 값을 만나면 바꿔요.


    // [연습 4] 메뉴 배열 arrayOf("김밥", "라면", "떡볶이") 에서 "라면"을 "우동"으로 바꾸고,
    //          "1. 김밥" 처럼 1부터 시작하는 번호와 함께 출력해 보세요.


    // [연습 5] IntArray(3) 을 만들고, 숫자 3개를 입력받아 채운 뒤 출력해 보세요.


    // [연습 6] arrayOf("가", "나", "다", "라", "마") 를 거꾸로(마 라 다 나 가) 한 줄에 출력해 보세요.


    // [연습 7] 이름 배열 arrayOf("민수", "영희", "철수", "지수") 와
    //          점수 배열 arrayOf(82, 95, 70, 88) 을 같은 번호로 짝지어 "민수: 82점" 처럼 출력하고,
    //          최고점 학생의 이름과 점수도 출력해 보세요. (정답: 영희, 95점)
    //          힌트: 최고점의 "번호"를 var best 에 기억해 두세요.


    // [연습 8] 행운의 숫자 배열 arrayOf(3, 7, 12, 25, 31) 을 만들고, 숫자를 입력받아서
    //          배열에 있으면 몇 번째에 있는지, 없으면 "아쉽지만 없어요." 를 출력해 보세요.


}
