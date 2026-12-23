// ==========================================================
// Chapter 32. enum class 와 sealed class — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
// 따라 쓰기: // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//
// [실행 방법]
//   kotlinc chapters/ch32_enum_sealed/practice.kt -include-runtime -d out.jar
//   java -jar out.jar
// ==========================================================


// ----- [따라 쓰기 1] enum class 와 when (main 바깥) -----
// enum class TrafficLight {
//     RED, YELLOW, GREEN
// }
//
// fun action(light: TrafficLight): String {
//     return when (light) {
//         TrafficLight.RED -> "멈추세요"
//         TrafficLight.YELLOW -> "조심하세요"
//         TrafficLight.GREEN -> "건너세요"
//     }
// }


// ----- [따라 쓰기 2] 정보가 있는 enum (main 바깥) -----
// enum class Coffee(val korean: String, val price: Int) {
//     AMERICANO("아메리카노", 4000),
//     LATTE("카페라떼", 4500),
//     MOCHA("카페모카", 5000)
// }


// ----- [따라 쓰기 3] sealed interface (main 바깥) -----
// sealed interface UiState {
//     data object Loading : UiState
//     data class Success(val data: String) : UiState
//     data class Error(val message: String) : UiState
// }
//
// fun render(state: UiState) {
//     when (state) {
//         is UiState.Loading -> println("불러오는 중...")
//         is UiState.Success -> println("결과: ${state.data}")
//         is UiState.Error -> println("오류: ${state.message}")
//     }
// }


// ----- [따라 쓰기 7] enum 안에 함수 넣기 (main 바깥) -----
// enum class Grade(val minScore: Int, val korean: String) {
//     GOLD(90, "골드"),
//     SILVER(70, "실버"),
//     BRONZE(0, "브론즈");
//
//     fun badge(): String {
//         return "[$korean]"
//     }
// }
//
// fun gradeOf(score: Int): Grade {
//     return Grade.entries.first { score >= it.minScore }
// }


// ----- [따라 쓰기 8] 값을 돌려주는 when 과 sealed (main 바깥) -----
// fun stateMessage(state: UiState): String {
//     return when (state) {
//         is UiState.Loading -> "불러오는 중..."
//         is UiState.Success -> "결과: ${state.data}"
//         is UiState.Error -> "오류: ${state.message}"
//     }
// }


// ==================== 연습 문제: 클래스·함수 만드는 곳 ====================
// 따라 쓰기에서 만든 이름(UiState, render 등)과 겹치지 않게 주의하세요!



fun main() {

    // ----- [따라 쓰기 4] enum 사용하기 (main 안) -----
    // var light = TrafficLight.RED
    // println(light)
    // println(action(light))
    // light = TrafficLight.GREEN
    // println(action(light))


    // ----- [따라 쓰기 5] 정보가 있는 enum 사용하기 (main 안) -----
    // val order = Coffee.LATTE
    // println("${order.korean}: ${order.price}원")
    // for (coffee in Coffee.entries) {
    //     println("${coffee.korean} ${coffee.price}원")
    // }


    // ----- [따라 쓰기 6] sealed 상태 그리기 (main 안) -----
    // render(UiState.Loading)
    // render(UiState.Success("오늘의 날씨: 맑음"))
    // render(UiState.Error("인터넷 연결을 확인해 주세요"))


    // ----- [따라 쓰기 9] name, ordinal, find, enum 함수 (main 안) -----
    // val drink = Coffee.LATTE
    // println(drink.name)
    // println(drink.ordinal)
    // val found = Coffee.entries.find { it.name == "MOCHA" }
    // println(found)
    // val missing = Coffee.entries.find { it.name == "TEA" }
    // println(missing)
    //
    // println(gradeOf(95).badge())
    // println(gradeOf(75))
    // println(gradeOf(30).korean)
    //
    // println(stateMessage(UiState.Success("오늘의 날씨: 맑음")))


    // ==================== 연습 문제: 호출하는 곳 ====================

    // [연습 1] 월~일 7개 값을 가진 enum class Day 를 만들고,
    //          토요일·일요일이면 true 를 돌려주는 isWeekend(day) 함수를 만들어 보세요.


    // [연습 2] 한글 이름과 순서를 가진 enum class Planet (수성, 금성, 지구, 화성)을 만들고
    //          entries 로 "3번째 행성: 지구" 처럼 모두 출력해 보세요.


    // [연습 3] 결제 결과를 나타내는 sealed interface PaymentResult 를 만들어 보세요.
    //          Success(amount), Failed(reason), Cancelled 세 종류이고,
    //          showResult(result) 함수에서 when 으로 각각 다르게 출력해요.


    // [연습 4] (도전) 도시 이름을 받아서 UiState 를 돌려주는 fetchWeather(city) 함수를 만들어 보세요.
    //          "서울", "부산"이면 Success, 빈 문자열이면 Error("도시 이름을 입력해 주세요"),
    //          그 외는 Error("'○○'의 날씨 정보가 없어요") 를 돌려주고, render 로 출력해요.


    // [연습 5] listOf("LATTE", "mocha", "TEA") 를 돌면서 Coffee.entries.find 로 메뉴를 찾아 보세요.
    //          있으면 "카페라떼 주문 완료 (4500원)", 없으면 "'TEA'는 없는 메뉴예요." 출력.
    //          힌트: 소문자로 들어와도 찾을 수 있게 text.uppercase() 로 비교해요.


    // [연습 6] 봄·여름·가을·겨울을 가진 enum class Season(korean) 에 다음 계절을 돌려주는 next() 를 넣어 보세요.
    //          겨울 다음은 다시 봄이에요. 힌트: entries[(ordinal + 1) % entries.size]


    // [연습 7] (도전) Move(steps), Turn(direction), Stop 세 종류를 가진 sealed interface Command 를 만들고,
    //          명령 리스트를 돌면서 execute(command) 의 결과("3칸 앞으로" 등)를 출력해 보세요.
    //          마지막에 Move 의 steps 를 모두 더한 총 이동 칸 수도 출력해요.


}
