// ==========================================================
// Chapter 22. 리스트 (List) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch22_list/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 리스트를 받는 함수 (main 바깥) -----
// fun average(numbers: List<Int>): Double {
//     var sum = 0
//     for (n in numbers) {
//         sum += n
//     }
//     return sum.toDouble() / numbers.size
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 2] 기본 사용법 -----
    // val scores = listOf(90, 85, 77, 68, 95)
    // println(scores)
    // println(scores[0])
    // println(scores.size)
    // for (score in scores) {
    //     print("$score ")
    // }
    // println()


    // ----- [따라 쓰기 3] 편리한 기능들 -----
    // val fruits = listOf("사과", "바나나", "포도", "바나나")
    // println(fruits.first())
    // println(fruits.last())
    // println(fruits.contains("포도"))
    // println("수박" in fruits)
    // println(fruits.indexOf("바나나"))
    // println(fruits.indexOf("수박"))
    // println(fruits.isEmpty())
    // println(fruits.joinToString(" / "))


    // ----- [따라 쓰기 4] 리스트를 함수에 넘기기 -----
    // println(average(scores))


    // ----- [따라 쓰기 5] 일부 꺼내기와 더하기 -----
    // val ranks = listOf(10, 20, 30, 40, 50)
    // println(ranks.take(3))
    // println(ranks.drop(2))
    // println(ranks.subList(1, 3))
    // println(ranks.getOrNull(10))
    // println(listOf(1, 2) + listOf(3))
    // println(listOf(1, 2) == listOf(1, 2))


    // ----- [따라 쓰기 6] split -----
    // ※ 실행할 때 숫자 세 개를 띄어쓰기 한 번씩으로 구분해서 입력하세요. (예: 10 20 30)
    // val fruitList = "사과,바나나,포도".split(",")
    // println(fruitList)
    // print("숫자 세 개 (띄어쓰기로 구분): ")
    // val parts = readln().split(" ")
    // var total = 0
    // for (part in parts) {
    //     total += part.toInt()
    // }
    // println("합계: $total")


    // ==================== 연습 문제: 함수 호출하는 곳 ====================

    // [연습 1] 동물 4마리가 들어간 리스트를 만들고
    //          리스트 전체, 첫 번째, 마지막, 개수, "토끼"의 위치를 출력해 보세요.


    // [연습 2] 과일 리스트를 만들고, 과일 이름을 입력받아서
    //          있으면 몇 번째에 있는지, 없으면 "없어요"를 출력해 보세요.


    // [연습 3] List<Int> 를 받아서 가장 큰 값을 돌려주는 findMax 함수를 만들어 보세요.


    // [연습 4] listOf(4, 7, 10, 13, 16, 19) 에서 짝수가 몇 개인지 세어 보세요. (정답: 3개)


    // [연습 5] 라면 끓이는 순서를 리스트로 만들고, joinToString(" → ") 으로 출력해 보세요.


    // [연습 6] 순위 리스트 listOf("영희", "민수", "지수", "철수", "수진") 에서
    //          시상대(앞 3명)와 나머지를 take, drop 으로 출력하고, getOrNull(9) 도 출력해 보세요.


    // [연습 7] "나는 코틀린을 공부하는 중이에요" 를 split(" ") 으로 나눠서
    //          단어 수, 첫 단어, 마지막 단어를 출력해 보세요.


    // [연습 8] 점수 여러 개를 한 줄에 띄어쓰기로 입력받아서 평균을 출력해 보세요.
    //          (90 80 70 을 입력하면 평균: 80.0)


}
