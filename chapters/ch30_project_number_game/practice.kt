// ==========================================================
// Chapter 30. 기초편 마무리 프로젝트: 숫자 맞추기 게임 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// 단계 1 → 2 → 3 순서로 게임을 조금씩 완성해요.
// 단계 하나를 쓸 때마다 실행해 보면서 에러가 없는지 확인하세요.
//
// [실행 방법] 입력을 받으므로 꼭 터미널에서 실행하세요.
//   kotlinc chapters/ch30_project_number_game/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] 단계 1: 안전하게 숫자 입력받기 (main 바깥) -----
// fun readGuess(): Int {
//     while (true) {
//         print("1~100 사이 숫자를 맞혀 보세요: ")
//         val guess = readln().toIntOrNull()
//
//         if (guess == null) {
//             println("숫자를 입력해 주세요!")
//             continue
//         }
//         if (guess !in 1..100) {
//             println("1부터 100 사이로 입력해 주세요!")
//             continue
//         }
//         return guess
//     }
// }


// ----- [따라 쓰기 2] 단계 2: 한 판 진행하기 (main 바깥) -----
// fun playOneGame(): Int {
//     val answer = (1..100).random()
//     val guesses = mutableListOf<Int>()
//
//     while (true) {
//         val guess = readGuess()
//         guesses.add(guess)
//
//         when {
//             guess < answer -> println("UP!")
//             guess > answer -> println("DOWN!")
//             else -> {
//                 println("정답! ${guesses.size}번 만에 맞혔어요.")
//                 println("입력한 숫자들: ${guesses.joinToString(" → ")}")
//                 return guesses.size
//             }
//         }
//     }
// }


// ----- [따라 쓰기 4] 더 다듬기 1: y/n 질문 함수 (main 바깥) -----
// fun readYesNo(question: String): Boolean {
//     while (true) {
//         print("$question (y/n): ")
//         when (readln().trim().lowercase()) {
//             "y", "yes" -> return true
//             "n", "no" -> return false
//             else -> println("y 또는 n 으로 답해 주세요!")
//         }
//     }
// }


// ----- [따라 쓰기 5] 더 다듬기 2: 기록 통계 (main 바깥) -----
// fun showStats(records: List<Int>) {
//     if (records.isEmpty()) {
//         println("아직 기록이 없어요.")
//         return
//     }
//     println("===== 오늘의 기록 =====")
//     println("플레이한 판 수: ${records.size}판")
//     println("평균 시도 횟수: ${"%.1f".format(records.average())}번")
//     println("최고 기록: ${records.min()}번")
// }


// ----- [따라 쓰기 6] 더 다듬기 3: 판단 함수 (main 바깥) -----
// fun judge(guess: Int, answer: Int): String {
//     return when {
//         guess < answer -> "UP!"
//         guess > answer -> "DOWN!"
//         else -> "정답!"
//     }
// }


// ==================== 연습 문제: 함수·클래스 만드는 곳 ====================



fun main() {

    // ----- [따라 쓰기 3] 단계 3: 여러 판 반복과 최고 기록 (main 안) -----
    // println("===== 숫자 맞추기 게임 =====")
    // var bestRecord: Int? = null
    //
    // while (true) {
    //     val attempts = playOneGame()
    //
    //     if (bestRecord == null || attempts < bestRecord) {
    //         bestRecord = attempts
    //         println("최고 기록 달성!")
    //     }
    //     println("최고 기록: ${bestRecord}번")
    //
    //     print("한 판 더? (y/n): ")
    //     if (readln() != "y") {
    //         println("게임을 종료합니다. 고마워요!")
    //         break
    //     }
    // }


    // ----- [따라 쓰기 7] 다듬은 함수 시험하기 (main 안) -----
    // ※ 따라 쓰기 3의 게임을 끝낸(n) 다음에 실행돼요. 바로 보고 싶으면 따라 쓰기 3을 잠깐 주석 처리하세요.
    // println(judge(30, 50))
    // println(judge(70, 50))
    // println(judge(50, 50))
    // showStats(listOf(7, 5, 9))
    // showStats(listOf())
    // if (readYesNo("결과를 저장할까요?")) {
    //     println("저장했어요!")
    // } else {
    //     println("저장하지 않았어요.")
    // }


    // ==================== 연습 문제 ====================
    // 연습 문제는 위에서 완성한 게임 코드를 직접 고치면서 풀어요.

    // [연습 1] 난이도 선택 기능을 넣어 보세요. (1: 1~50, 2: 1~100, 3: 1~1000)
    //          힌트: readGuess 와 playOneGame 이 최댓값 max 를 매개변수로 받게 바꿔요.


    // [연습 2] 기회를 10번으로 제한해 보세요. 10번 안에 못 맞히면 "게임 오버! 정답은 ○○였어요." 출력.
    //          힌트: for (tryNumber in 1..10), 실패하면 null 을 돌려주게 반환 자료형을 Int? 로


    // [연습 3] 정답과의 차이가 5 이하이면 "UP! (거의 다 왔어요!)" 처럼 힌트를 덧붙이는
    //          hint(guess, answer) 함수를 만들어서 게임에 적용해 보세요.


    // [연습 4] (도전) 여러 사람이 번갈아 플레이하고 순위표를 보여 주세요.
    //          data class GameRecord(val name: String, val attempts: Int) 를 만들고,
    //          sortedBy { it.attempts } 로 정렬해서 "1위: 민수 - 5번" 처럼 출력해요.


    // [연습 5] 따라 쓰기 3의 "한 판 더? (y/n)" 부분을 readYesNo("한 판 더?") 로 바꿔 보세요.
    //          "Y", " yes " 를 입력해도 계속되고, 엉뚱한 답이면 다시 물어야 해요.


    // [연습 6] 판마다 시도 횟수를 val records = mutableListOf<Int>() 에 모으고,
    //          게임을 끝낼 때 showStats(records) 로 통계를 보여 주세요.
    //          힌트: 방금 넣은 기록이 records.min() 과 같으면 최고 기록이에요.


    // [연습 7] (도전) 정답을 받아서 컴퓨터가 스스로 맞히는 autoPlay(answer) 함수를 만들어 보세요.
    //          low = 1, high = 100 에서 시작해 가운데 (low + high) / 2 를 고르고,
    //          judge 결과가 UP 이면 low = guess + 1, DOWN 이면 high = guess - 1 로 범위를 줄여요.
    //          autoPlay(77) → 7번 만에 맞혀요.


}
