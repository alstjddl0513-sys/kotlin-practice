# Chapter 32. `enum class`와 `sealed class`

## 이번 장에서 배울 것

- 정해진 몇 가지 값 중 하나만 가질 수 있는 **`enum class`**
- 정해진 몇 가지 **종류** 중 하나인 **`sealed`** (안드로이드 화면 상태에 정말 많이 써요)
- `when`과 함께 쓰면 빠뜨린 경우를 코틀린이 잡아 주는 이유
- enum 값이 기본으로 가진 `name`, `ordinal`과 문자열로 enum 값 찾기
- enum 안에 **함수** 넣기
- sealed에 새 종류를 추가하면 **고칠 곳을 코틀린이 알려 주는** 모습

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

## 4. enum 값이 기본으로 가진 것

모든 enum 값은 따로 만들지 않아도 `name`과 `ordinal`을 가지고 있어요.

```kotlin
val drink = Coffee.LATTE
println(drink.name)      // LATTE   ← 코드에 쓴 이름 그대로 (문자열)
println(drink.ordinal)   // 1       ← 몇 번째 값인지 (0부터 시작!)
```

### 문자열로 enum 값 찾기

사용자가 `"MOCHA"`라고 입력했을 때 `Coffee.MOCHA`를 찾고 싶다면 `entries`에서 `find`로 찾아요. (27장)

```kotlin
val text = "MOCHA"
val found = Coffee.entries.find { it.name == text }
println(found)           // MOCHA

val missing = Coffee.entries.find { it.name == "TEA" }
println(missing)         // null  ← 없으면 null
```

`find`는 없으면 `null`을 돌려주니까 25장의 `?.`, `?:`로 안전하게 다룰 수 있어요.

> ⚠️ `Coffee.valueOf("TEA")`라는 방법도 있지만, 없는 이름을 넣으면 `IllegalArgumentException: No enum constant Coffee.TEA` 예외가 나며 멈춰요. 사용자 입력에는 `find`가 안전해요.

## 5. enum 안에 함수 넣기

enum도 클래스라서 안에 함수를 넣을 수 있어요. 이때 **값 목록 끝에 `;`**를 꼭 붙여요.

```kotlin
enum class Grade(val minScore: Int, val korean: String) {
    GOLD(90, "골드"),
    SILVER(70, "실버"),
    BRONZE(0, "브론즈");          // ← 뒤에 함수가 오니까 ; 필수!

    fun badge(): String {
        return "[$korean]"
    }
}

fun gradeOf(score: Int): Grade {
    return Grade.entries.first { score >= it.minScore }
}

fun main() {
    println(gradeOf(95).badge())   // [골드]
    println(gradeOf(75))           // SILVER
    println(gradeOf(30).korean)    // 브론즈
}
```

### 해석

- `badge()`는 값마다 자기 `korean`을 써서 결과를 만들어요. `Grade.GOLD.badge()` → `[골드]`
- `gradeOf`는 `entries`를 **위에서부터** 보면서 `score >= minScore`인 첫 번째 값을 골라요. 그래서 값을 **높은 점수 순서로** 적어 두는 게 중요해요.
- `BRONZE`의 기준이 0이라서 0점 이상이면 무조건 걸려요. 그래서 `first`가 실패할 일이 없어요.

## 6. 새 종류를 추가하면 고칠 곳을 알려 줘요

앱을 만들다 보면 "결과가 비어 있음"이라는 상태가 새로 필요해질 수 있어요. `UiState`에 한 줄 추가해 볼게요.

```kotlin
sealed interface UiState {
    data object Loading : UiState
    data class Success(val data: String) : UiState
    data class Error(val message: String) : UiState
    data object Empty : UiState        // 새로 추가!
}
```

그러면 `UiState`를 `when`으로 다루던 곳에서 **바로 에러**가 나요.

```
error: 'when' expression must be exhaustive. Add the 'Empty' branch or an 'else' branch.
```

"`Empty`를 처리하는 줄을 넣으라"고 정확히 알려 줘요. 고칠 곳을 하나도 빠뜨릴 수 없어요.

```kotlin
fun stateMessage(state: UiState): String {
    return when (state) {
        is UiState.Loading -> "불러오는 중..."
        is UiState.Success -> "결과: ${state.data}"
        is UiState.Error -> "오류: ${state.message}"
        is UiState.Empty -> "표시할 내용이 없어요"
    }
}
```

> 💡 그래서 sealed나 enum을 `when`으로 다룰 때는 **`else`를 쓰지 않는 게 좋아요.** `else`가 있으면 새 종류도 `else`로 조용히 흘러가서, 코틀린이 알려 주지 못해요.

## 꼭 기억할 것

1. 몇 가지 값 중 하나 → `enum class 이름 { 값1, 값2 }`
2. 종류마다 정보가 다르면 → `sealed interface` + `data class` / `data object`
3. `when`으로 모든 경우를 처리하면 `else`가 필요 없고, 빠뜨리면 에러로 알려 줘요.
4. sealed 종류 검사는 `is`
5. enum 값의 이름은 `name`, 순서(0부터)는 `ordinal`, 문자열로 찾을 땐 `entries.find { it.name == 글자 }`
6. enum 안에 함수를 넣을 때는 값 목록 끝에 `;`
7. sealed·enum의 `when`에는 `else`를 쓰지 마세요. 새 종류가 생기면 코틀린이 고칠 곳을 알려 줘요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `TrafficLight.Red` | 정의한 이름 그대로 써야 해요. `RED`와 `Red`는 달라요. |
| `when (state) { UiState.Success -> ... }` | sealed의 data class 종류는 `is`를 붙여요. → `is UiState.Success` |
| `when`에서 한 경우를 빠뜨림 | 값으로 쓰는 `when`이면 에러가 나요. 모든 경우를 적으세요. |
| enum 값 목록 뒤에 함수를 쓰면서 `;` 생략 | 목록 뒤에 다른 내용이 오면 마지막 값 뒤에 `;`가 필요해요. |
| `ordinal`이 1부터라고 생각함 | 리스트 인덱스처럼 **0부터** 시작해요. 첫 번째 값의 `ordinal`은 0이에요. |
| 사용자 입력을 `Coffee.valueOf(text)`로 바꿈 | 없는 이름이면 예외로 멈춰요. `entries.find { it.name == text }`를 쓰세요. |
| `"latte"`로 찾았는데 `null` | `name`은 코드에 쓴 그대로(`LATTE`)라 대소문자가 달라요. `text.uppercase()`로 맞춰서 비교하세요. |
| sealed `when`에 습관처럼 `else` 추가 | 새 종류를 추가해도 에러가 안 나서 처리를 빠뜨리기 쉬워요. |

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

### 연습 5. 입력한 글자로 커피 찾기

```kotlin
enum class Coffee(val korean: String, val price: Int) {
    AMERICANO("아메리카노", 4000),
    LATTE("카페라떼", 4500),
    MOCHA("카페모카", 5000)
}

fun main() {
    val orders = listOf("LATTE", "mocha", "TEA")
    for (text in orders) {
        val coffee = Coffee.entries.find { it.name == text.uppercase() }
        if (coffee == null) {
            println("'$text'는 없는 메뉴예요.")
        } else {
            println("${coffee.korean} 주문 완료 (${coffee.price}원)")
        }
    }
}
```

실행 결과:

```
카페라떼 주문 완료 (4500원)
카페모카 주문 완료 (5000원)
'TEA'는 없는 메뉴예요.
```

> 연습장에서는 따라 쓰기 2에서 이미 `Coffee`를 만들었으니 `main` 안의 코드만 쓰세요.

### 연습 6. 다음 계절 알려 주기

```kotlin
enum class Season(val korean: String) {
    SPRING("봄"),
    SUMMER("여름"),
    FALL("가을"),
    WINTER("겨울");

    fun next(): Season {
        return entries[(ordinal + 1) % entries.size]
    }
}

fun main() {
    for (season in Season.entries) {
        println("${season.korean} 다음은 ${season.next().korean}")
    }
}
```

실행 결과:

```
봄 다음은 여름
여름 다음은 가을
가을 다음은 겨울
겨울 다음은 봄
```

`WINTER`의 `ordinal`은 3이에요. `(3 + 1) % 4`는 0이라서 다시 처음인 `SPRING`으로 돌아가요. (5장 나머지 연산)
enum 안에서는 `Season.entries`를 그냥 `entries`라고 써도 돼요.

### 연습 7. (도전) 로봇 명령 sealed

```kotlin
sealed interface Command {
    data class Move(val steps: Int) : Command
    data class Turn(val direction: String) : Command
    data object Stop : Command
}

fun execute(command: Command): String {
    return when (command) {
        is Command.Move -> "${command.steps}칸 앞으로"
        is Command.Turn -> "${command.direction}쪽으로 회전"
        is Command.Stop -> "정지"
    }
}

fun main() {
    val commands = listOf(
        Command.Move(3),
        Command.Turn("왼"),
        Command.Move(2),
        Command.Stop
    )
    for (c in commands) {
        println(execute(c))
    }

    val total = commands.filterIsInstance<Command.Move>().sumOf { it.steps }
    println("총 이동: ${total}칸")
}
```

실행 결과:

```
3칸 앞으로
왼쪽으로 회전
2칸 앞으로
정지
총 이동: 5칸
```

`filterIsInstance<Command.Move>()`는 리스트에서 `Move`인 것만 골라 `Move` 리스트로 돌려줘요. `filter { it is Command.Move }`와 비슷하지만, 결과가 `Move` 리스트라서 바로 `it.steps`를 쓸 수 있어요.
