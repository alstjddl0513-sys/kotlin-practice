// ==========================================================
// Chapter 35. 코루틴 기초 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 코루틴 라이브러리가 필요해서 명령이 조금 길어요. (libs 폴더 확인!)
//   kotlinc -cp libs/kotlinx-coroutines-core-jvm-1.9.0.jar chapters/ch35_coroutine_basics/practice.kt -include-runtime -d out.jar
//   java -cp "out.jar;libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
//   (위 두 줄은 Windows PowerShell 기준이에요. Mac 터미널에서는 둘째 줄 대신 아래 줄을 써요. ; 가 : 로 바뀌어요.)
//   Mac:  java -cp "out.jar:libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
//
// ※ 코루틴은 동시에 실행돼서, 따라 쓰기를 한꺼번에 실행하면 출력이 섞여요.
//   하나를 따라 쓰고 실행해 본 뒤, 다음 것을 하기 전에 앞의 것을 주석 처리(Windows: Ctrl + /, Mac: ⌘ + /)하세요.
// ==========================================================

// ※ 아래 import 줄은 지우지 마세요. 코루틴 기능을 가져오는 줄이에요.
import kotlinx.coroutines.*


// ----- [따라 쓰기 1] suspend 함수 (main 바깥) -----
// suspend fun boilWater() {
//     println("물 올림")
//     delay(1000)
//     println("물 끓음")
// }


// ----- [따라 쓰기 2] 값을 받는 suspend 함수 (main 바깥) -----
// suspend fun cook(name: String, seconds: Int) {
//     println("$name 시작")
//     delay(seconds * 1000L)
//     println("$name 완성!")
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



// ※ 이번 장부터 main 은 "fun main(): Unit = runBlocking {" 으로 시작해요.
//   (: Unit 이 없으면 마지막 줄이 launch 일 때 실행이 안 돼요. 설명서 "1. 첫 코루틴" 참고)
fun main(): Unit = runBlocking {

    // ----- [따라 쓰기 3] 첫 코루틴 (main 안) -----
    // launch {
    //     delay(1000)
    //     println("1초 뒤: 라면 완성!")
    // }
    // println("바로: 김밥 말기 시작")


    // ----- [따라 쓰기 4] 여러 코루틴을 동시에 (main 안) -----
    // launch {
    //     delay(3000)
    //     println("라면 완성 (3초)")
    // }
    // launch {
    //     delay(1000)
    //     println("계란 완성 (1초)")
    // }
    // launch {
    //     delay(2000)
    //     println("김밥 완성 (2초)")
    // }
    // println("요리 시작!")


    // ----- [따라 쓰기 5] suspend 함수 부르기 (main 안) -----
    // boilWater()
    // println("라면 넣기")
    // launch { cook("라면", 3) }
    // launch { cook("계란", 1) }
    // println("주문 두 개 받음")


    // ----- [따라 쓰기 6] repeat + launch (main 안) -----
    // repeat(3) { i ->
    //     launch {
    //         delay((3 - i) * 500L)
    //         println("${i + 1}번 손님 주문 완료")
    //     }
    // }
    // println("주문 3개 접수")


    // ----- [따라 쓰기 7] join 으로 기다리기 (main 안) -----
    // val downloadJob = launch {
    //     println("다운로드 시작")
    //     delay(1000)
    //     println("다운로드 끝")
    // }
    // println("기다리는 중...")
    // downloadJob.join()
    // println("설치 시작")


    // ----- [따라 쓰기 8] 코루틴 만 개 (main 안) -----
    // var finished = 0
    // val jobs = List(10000) {
    //     launch {
    //         delay(1000)
    //         finished++
    //     }
    // }
    // jobs.joinAll()
    // println("끝난 코루틴: ${finished}개")


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] 3, 2, 1 을 1초 간격으로 출력한 뒤 "발사!" 를 출력해 보세요.


    // [연습 2] download(file, seconds) suspend 함수를 만들고,
    //          파일 세 개를 launch 로 동시에 다운로드해 보세요. (시작/완료 메시지 출력)


    // [연습 3] 1초 걸리는 task(name) 을 만들고, A·B·C 를 차례대로 한 번 (3초),
    //          launch 로 동시에 한 번 (1초) 실행해서 걸리는 시간을 비교해 보세요.


    // [연습 4] (도전) 2초 뒤에 "김코틀"을 돌려주는 suspend fun fetchUserName(): String 을 만들고
    //          "로딩 중..." → (2초 후) "환영합니다, 김코틀님!" 을 출력해 보세요.


    // [연습 5] repeat(5) 와 launch 로 택배 5개를 동시에 출발시키고,
    //          i번째 택배는 (i + 1) * 300L 밀리초 뒤에 "○번 택배 도착" 을 출력하게 해 보세요.


    // [연습 6] 1초 걸리는 빨래, 2초 걸리는 설거지를 launch 로 동시에 시작하고,
    //          둘 다 join() 으로 기다린 뒤 "집안일 모두 끝! 이제 쉬어요." 를 출력해 보세요.


    // [연습 7] (도전) List(100) { i -> launch { ... } } 로 코루틴 100개를 만들어서
    //          각자 0.1초 기다린 뒤 total 에 i + 1 을 더하게 하고, joinAll() 후 합계(5050)를 출력해 보세요.


}
