// ==========================================================
// Chapter 36. 코루틴 활용 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법] 코루틴 라이브러리가 필요해요. (35장과 같은 방식)
//   kotlinc -cp libs/kotlinx-coroutines-core-jvm-1.9.0.jar chapters/ch36_coroutine_advanced/practice.kt -include-runtime -d out.jar
//   java -cp "out.jar;libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
//   (위 두 줄은 Windows PowerShell 기준이에요. Mac 터미널에서는 둘째 줄 대신 아래 줄을 써요. ; 가 : 로 바뀌어요.)
//   Mac:  java -cp "out.jar:libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
//
// ※ 코루틴은 동시에 실행돼서, 따라 쓰기를 한꺼번에 실행하면 출력이 섞여요.
//   하나를 따라 쓰고 실행해 본 뒤, 다음 것을 하기 전에 앞의 것을 주석 처리(Windows: Ctrl + /, Mac: ⌘ + /)하세요.
// ==========================================================

// ※ 아래 import 줄은 지우지 마세요.
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis


// ----- [따라 쓰기 1] 값을 돌려주는 suspend 함수 (main 바깥) -----
// suspend fun getWeather(): String {
//     delay(1000)
//     return "맑음"
// }
//
// suspend fun getTemperature(): Int {
//     delay(1000)
//     return 23
// }


// ----- [따라 쓰기 2] withContext (main 바깥) -----
// suspend fun loadFile(): String {
//     return withContext(Dispatchers.IO) {
//         delay(1000)
//         "파일 내용: 안녕하세요"
//     }
// }


// ----- [따라 쓰기 3] 실패할 수 있는 suspend 함수 (main 바깥) -----
// suspend fun fetchData(success: Boolean): String {
//     delay(500)
//     if (!success) {
//         throw Exception("서버 연결 실패")
//     }
//     return "데이터 도착!"
// }


// ----- [따라 쓰기 8] 오래 걸리는 suspend 함수 (main 바깥) -----
// suspend fun slowSearch(): String {
//     delay(3000)
//     return "검색 결과"
// }


// ----- [따라 쓰기 9] 페이지 불러오기 (main 바깥) -----
// suspend fun loadPage(page: Int): String {
//     delay(1000)
//     return "${page}페이지"
// }


// ==================== 연습 문제: 함수 만드는 곳 ====================



fun main(): Unit = runBlocking {

    // ----- [따라 쓰기 4] async / await (main 안) -----
    // val weather = async { getWeather() }
    // val temperature = async { getTemperature() }
    // println("날씨: ${weather.await()}, 기온: ${temperature.await()}도")


    // ----- [따라 쓰기 5] 걸린 시간 재기 (main 안) -----
    // val sequential = measureTimeMillis {
    //     getWeather()
    //     getTemperature()
    // }
    // println("차례대로: ${sequential}ms")
    // val parallel = measureTimeMillis {
    //     val w = async { getWeather() }
    //     val t = async { getTemperature() }
    //     w.await()
    //     t.await()
    // }
    // println("동시에: ${parallel}ms")


    // ----- [따라 쓰기 6] withContext 와 예외 처리 (main 안) -----
    // println("파일 읽는 중...")
    // println(loadFile())
    // try {
    //     println(fetchData(true))
    //     println(fetchData(false))
    // } catch (e: Exception) {
    //     println("오류: ${e.message}")
    // }


    // ----- [따라 쓰기 7] 취소하기 (main 안) -----
    // val job = launch {
    //     repeat(10) { i ->
    //         println("다운로드 중... ${(i + 1) * 10}%")
    //         delay(300)
    //     }
    // }
    // delay(1000)
    // job.cancel()
    // println("사용자가 다운로드를 취소했어요.")


    // ----- [따라 쓰기 10] 시간 제한 (main 안) -----
    // val fast = withTimeoutOrNull(5000) { slowSearch() }
    // println(fast)
    // val result = withTimeoutOrNull(1000) { slowSearch() }
    // println(result ?: "시간 초과! 검색을 멈췄어요.")


    // ----- [따라 쓰기 11] awaitAll (main 안) -----
    // val time = measureTimeMillis {
    //     val pages = (1..3).map { p -> async { loadPage(p) } }.awaitAll()
    //     println(pages)
    // }
    // println("걸린 시간: ${time}ms")


    // ----- [따라 쓰기 12] 취소돼도 finally (main 안) -----
    // val conn = launch {
    //     try {
    //         repeat(10) { i ->
    //             println("데이터 받는 중 ${i + 1}")
    //             delay(400)
    //         }
    //     } finally {
    //         println("연결을 닫았어요.")
    //     }
    // }
    // delay(1000)
    // conn.cancel()
    // println("취소 요청")


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] 1초 뒤 3000 을 돌려주는 getPriceA, 1.5초 뒤 4500 을 돌려주는 getPriceB 를 만들고
    //          async 로 동시에 받아서 합계를 출력해 보세요.


    // [연습 2] 0.5초 걸리는 slowSquare(n) 을 만들고, listOf(1, 2, 3, 4) 의 제곱을
    //          차례대로 구할 때와 async 로 동시에 구할 때의 시간을 measureTimeMillis 로 비교해 보세요.


    // [연습 3] withContext(Dispatchers.IO) 안에서 0.8초 기다린 뒤 "사용자7" 같은 문자열을 돌려주는
    //          loadUser(id) 함수를 만들어 보세요.


    // [연습 4] (도전) 처음 두 번은 실패하고 세 번째에 성공하는 unstableRequest() 를 만들고,
    //          성공할 때까지 최대 5번 다시 시도해 보세요.
    //          힌트: 시도 횟수는 함수 바깥의 var tryCount 에 저장, 성공하면 return@runBlocking


    // [연습 5] (도전) 1초마다 "○초째 응답 기다리는 중..." 을 출력하는 코루틴을 만들고,
    //          3.5초 뒤에 취소해 보세요.


    // [연습 6] millis 만큼 기다린 뒤 "○○ 응답 도착" 을 돌려주는 request(name, millis) 를 만들고,
    //          withTimeoutOrNull(2000) 으로 1초짜리 서버A, 3초짜리 서버B 를 불러 보세요.
    //          시간 초과면 ?: 로 "서버B 시간 초과" 를 출력해요.


    // [연습 7] 1초 뒤 가게별 가격을 돌려주는 getPrice(shop) 을 만들고, 가게 4곳의 가격을
    //          map { async { ... } }.awaitAll() 로 한꺼번에 받아 가장 싼 가격과 걸린 시간을 출력해 보세요.


    // [연습 8] (도전) 0.5초마다 "다운로드 10%" 처럼 진행률을 출력하는 코루틴을 만들고 1.2초 뒤에 취소하세요.
    //          취소돼도 finally 에서 "임시 파일을 지웠어요." 가 나와야 하고,
    //          cancel() 다음 join() 을 해서 "다운로드를 취소했어요." 가 맨 마지막에 나오게 해 보세요.


}
