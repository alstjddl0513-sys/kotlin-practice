// ==========================================================
// Chapter 30. 최종 프로젝트: 숫자 맞추기 게임 — 따라 쓰기 & 연습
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


}
