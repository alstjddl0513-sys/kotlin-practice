# Chapter 32. `enum class`와 `sealed class`

## 이번 장에서 배울 것

- 정해진 몇 가지 값 중 하나만 가질 수 있는 **`enum class`**
- 정해진 몇 가지 **종류** 중 하나인 **`sealed`** (안드로이드 화면 상태에 정말 많이 써요)
- `when`과 함께 쓰면 빠뜨린 경우를 코틀린이 잡아 주는 이유

## 1. 문자열로 상태를 나타내면 생기는 문제

```kotlin
var light = "빨강"
light = "빨깡"   // 오타! 그런데 에러가 안 나요.
```

신호등 색은 **빨강, 노랑, 초록 딱 세 가지**뿐인데, 문자열은 아무 글자나 들어갈 수 있어서 실수를 막지 못해요.

## 2. `enum class`: 정해진 값 목록

```kotlin
enum class TrafficLight {
    RED, YELLOW, GREEN
}

fun main() {
    var light = TrafficLight.RED
    println(light)            // RED
    light = TrafficLight.GREEN
    // light = TrafficLight.BLUE   ❌ 에러! 목록에 없는 값은 못 써요.
}
```

| 조각 | 뜻 |
| --- | --- |
| `enum class TrafficLight` | "정해진 값 목록"을 만들어요. enum은 enumeration(나열)의 줄임말이에요. |
| `RED, YELLOW, GREEN` | 쓸 수 있는 값들이에요. 보통 **모두 대문자**로 써요. |
| `TrafficLight.RED` | 값을 쓸 때는 `클래스이름.값` |

### `when`과 함께 쓰기 ⭐

```kotlin
fun action(light: TrafficLight): String {
    return when (light) {
        TrafficLight.RED -> "멈추세요"
        TrafficLight.YELLOW -> "조심하세요"
        TrafficLight.GREEN -> "건너세요"
    }
}
```

**`else`가 없어요!** 코틀린이 "세 가지가 전부"라는 걸 알기 때문이에요.
나중에 `enum`에 값을 하나 더 추가하면, 이 `when`에서 **에러가 나서** 처리를 빠뜨린 곳을 알려 줘요. 정말 든든한 기능이에요.

### 값마다 정보 넣기

```kotlin
enum class Coffee(val korean: String, val price: Int) {
    AMERICANO("아메리카노", 4000),
    LATTE("카페라떼", 4500),
    MOCHA("카페모카", 5000)
}

fun main() {
    val order = Coffee.LATTE
    println("${order.korean}: ${order.price}원")   // 카페라떼: 4500원

    for (coffee in Coffee.entries) {               // 모든 값을 하나씩
        println("${coffee.korean} ${coffee.price}원")
    }
}
```

- 생성자 괄호에 프로퍼티를 만들면, 값마다 정보를 담을 수 있어요.
- 값 목록 뒤에 다른 내용이 올 때는 마지막 값 뒤에 세미콜론 `;`이 필요해요. (위 예제처럼 목록만 있으면 필요 없어요)
- `Coffee.entries` → 모든 값의 리스트예요.

## 3. `sealed`: 정해진 종류의 클래스들

`enum`은 값이 **딱 정해져** 있어요. 그런데 이런 경우는 어떨까요?

> 인터넷에서 데이터를 불러오는 화면은 세 가지 **상태** 중 하나예요.
> - **로딩 중** (정보 없음)
> - **성공** (불러온 **데이터**가 있음)
> - **실패** (**오류 메시지**가 있음)

상태마다 가진 정보가 달라요. 이럴 때 `sealed interface`를 써요.

```kotlin
sealed interface UiState {
    data object Loading : UiState
    data class Success(val data: String) : UiState
    data class Error(val message: String) : UiState
}
```

| 조각 | 뜻 |
| --- | --- |
| `sealed interface UiState` | "UiState의 종류는 **아래에 적은 것들뿐**"이라고 봉인(sealed)해요. |
| `data object Loading` | 정보가 없는 상태예요. 하나만 있으면 되니 `object`(34장)로 만들어요. |
| `data class Success(val data: String)` | 데이터를 가진 상태예요. |
| `data class Error(val message: String)` | 오류 메시지를 가진 상태예요. |
| `: UiState` | "나는 UiState의 한 종류야"라는 뜻이에요. (29장 인터페이스) |

### `when`으로 상태별 처리하기 ⭐

```kotlin
fun render(state: UiState) {
    when (state) {
        is UiState.Loading -> println("불러오는 중...")
        is UiState.Success -> println("결과: ${state.data}")
        is UiState.Error -> println("오류: ${state.message}")
    }
}

fun main() {
    render(UiState.Loading)
    render(UiState.Success("오늘의 날씨: 맑음"))
    render(UiState.Error("인터넷 연결을 확인해 주세요"))
}
```

| 조각 | 뜻 |
| --- | --- |
| `is UiState.Success` | "state가 Success **종류라면**"이에요. `is`는 종류를 검사해요. |
| `state.data` | `is`로 확인한 뒤에는 `Success`의 `data`를 바로 꺼낼 수 있어요. (25장 스마트 캐스트와 같은 원리) |

여기서도 **`else`가 필요 없어요.** 종류가 세 가지뿐이라는 걸 코틀린이 알아요.

> 📱 안드로이드 앱에서는 이 `UiState`를 보고 화면에 로딩 표시를 띄울지, 결과를 보여 줄지, 오류를 보여 줄지 정해요. 43장에서 실제로 써요!

## `enum` vs `sealed`

| | `enum class` | `sealed` |
| --- | --- | --- |
| 무엇을 나타내나 | 정해진 **값** 몇 개 | 정해진 **종류** 몇 개 |
| 각자 다른 정보? | ❌ 모두 같은 모양 | ⭕ 종류마다 다른 정보 |
| 예 | 요일, 신호등, 커피 메뉴 | 로딩/성공/실패, 결제 수단 |

## 꼭 기억할 것

1. 몇 가지 값 중 하나 → `enum class 이름 { 값1, 값2 }`
2. 종류마다 정보가 다르면 → `sealed interface` + `data class` / `data object`
3. `when`으로 모든 경우를 처리하면 `else`가 필요 없고, 빠뜨리면 에러로 알려 줘요.
4. sealed 종류 검사는 `is`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `TrafficLight.Red` | 정의한 이름 그대로 써야 해요. `RED`와 `Red`는 달라요. |
| `when (state) { UiState.Success -> ... }` | sealed의 data class 종류는 `is`를 붙여요. → `is UiState.Success` |
| `when`에서 한 경우를 빠뜨림 | 값으로 쓰는 `when`이면 에러가 나요. 모든 경우를 적으세요. |
| enum 값 목록 뒤에 함수를 쓰면서 `;` 생략 | 목록 뒤에 다른 내용이 오면 마지막 값 뒤에 `;`가 필요해요. |

## 연습 문제 정답

### 연습 1. 요일 enum

```kotlin
enum class Day {
    MON, TUE, WED, THU, FRI, SAT, SUN
}

fun isWeekend(day: Day): Boolean {
    return when (day) {
        Day.SAT, Day.SUN -> true
        else -> false
    }
}

fun main() {
    println(isWeekend(Day.MON))   // false
    println(isWeekend(Day.SUN))   // true
}
```

### 연습 2. 정보가 있는 enum

```kotlin
enum class Planet(val korean: String, val order: Int) {
    MERCURY("수성", 1),
    VENUS("금성", 2),
    EARTH("지구", 3),
    MARS("화성", 4)
}

fun main() {
    for (planet in Planet.entries) {
        println("${planet.order}번째 행성: ${planet.korean}")
    }
}
```

### 연습 3. 결제 결과 sealed

```kotlin
sealed interface PaymentResult {
    data class Success(val amount: Int) : PaymentResult
    data class Failed(val reason: String) : PaymentResult
    data object Cancelled : PaymentResult
}

fun showResult(result: PaymentResult) {
    when (result) {
        is PaymentResult.Success -> println("${result.amount}원 결제 완료!")
        is PaymentResult.Failed -> println("결제 실패: ${result.reason}")
        is PaymentResult.Cancelled -> println("결제를 취소했어요.")
    }
}

fun main() {
    showResult(PaymentResult.Success(15000))
    showResult(PaymentResult.Failed("잔액 부족"))
    showResult(PaymentResult.Cancelled)
}
```

### 연습 4. (도전) 상태를 돌려주는 함수

```kotlin
sealed interface UiState {
    data object Loading : UiState
    data class Success(val data: String) : UiState
    data class Error(val message: String) : UiState
}

fun fetchWeather(city: String): UiState {
    return when (city) {
        "서울" -> UiState.Success("서울: 맑음, 3도")
        "부산" -> UiState.Success("부산: 흐림, 8도")
        "" -> UiState.Error("도시 이름을 입력해 주세요")
        else -> UiState.Error("'$city'의 날씨 정보가 없어요")
    }
}

fun render(state: UiState) {
    when (state) {
        is UiState.Loading -> println("불러오는 중...")
        is UiState.Success -> println(state.data)
        is UiState.Error -> println("오류: ${state.message}")
    }
}

fun main() {
    for (city in listOf("서울", "제주", "")) {
        render(UiState.Loading)
        render(fetchWeather(city))
    }
}
```
