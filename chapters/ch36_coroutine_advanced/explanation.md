# Chapter 36. 코루틴 활용

## 이번 장에서 배울 것

- 결과를 돌려받는 코루틴 **`async` / `await`**
- 걸린 시간 재기 `measureTimeMillis`
- 일하는 장소를 바꾸는 **`withContext(Dispatchers.IO)`**
- 코루틴에서 **예외 처리**와 **취소**
- 너무 오래 걸리면 포기하는 **시간 제한** `withTimeoutOrNull`
- 여러 `async`를 한 번에 기다리는 **`awaitAll()`**
- 취소돼도 정리 작업을 하게 해 주는 **`finally`**

> 실행 방법은 35장과 같아요. VS Code 터미널에서 실행할 때는 `-cp`로 코루틴 라이브러리를 꼭 알려 주세요.
>
> 🌐 웹사이트의 **코드 실행** 탭에서는 라이브러리를 알아서 함께 쓰니까 그냥 실행하면 돼요.

## 1. `launch` vs `async`

35장의 `launch`는 일을 **시키기만** 하고 결과를 돌려받지 않았어요.
결과가 필요할 때는 **`async`** 를 써요.

```kotlin
import kotlinx.coroutines.*

suspend fun getWeather(): String {
    delay(1000)
    return "맑음"
}

suspend fun getTemperature(): Int {
    delay(1000)
    return 23
}

fun main() = runBlocking {
    val weather = async { getWeather() }
    val temperature = async { getTemperature() }

    println("날씨: ${weather.await()}, 기온: ${temperature.await()}도")
}
```

실행 결과 (1초 뒤):

```
날씨: 맑음, 기온: 23도
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `async { getWeather() }` | 코루틴을 출발시키고, 나중에 결과를 받을 수 있는 **번호표**를 돌려줘요. |
| `weather` | 번호표예요. (자료형은 `Deferred<String>`, "나중에 String을 줄게"라는 뜻) |
| `weather.await()` | 번호표를 내밀고 **결과가 나올 때까지 기다려서** 받아요. |

두 `async`가 **동시에** 출발하니까 1초 + 1초 = 2초가 아니라 **1초**면 둘 다 받을 수 있어요.

| | `launch` | `async` |
| --- | --- | --- |
| 결과 | 돌려받지 않음 | `await()`로 돌려받음 |
| 비유 | "택배 보내 줘" | "주문하고 번호표 받기" |

## 2. 걸린 시간 재기

```kotlin
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

// getWeather(), getTemperature()는 1번 예제의 함수를 그대로 함께 써요.

fun main() = runBlocking {
    val sequential = measureTimeMillis {
        getWeather()
        getTemperature()
    }
    println("차례대로: ${sequential}ms")    // 약 2000ms

    val parallel = measureTimeMillis {
        val w = async { getWeather() }
        val t = async { getTemperature() }
        w.await()
        t.await()
    }
    println("동시에: ${parallel}ms")        // 약 1000ms
}
```

`measureTimeMillis { }`는 중괄호 안의 일이 끝나는 데 걸린 시간을 밀리초로 알려 줘요.

## 3. `withContext(Dispatchers.IO)`: 무거운 일은 다른 곳에서

안드로이드 앱에는 화면을 그리는 **메인 스레드**가 있어요. 여기서 파일 읽기, 인터넷 요청 같은 **무거운 일**을 하면 화면이 멈춰요.
그래서 무거운 일은 **다른 일꾼(스레드)** 에게 맡겨요.

```kotlin
import kotlinx.coroutines.*

suspend fun loadFile(): String {
    return withContext(Dispatchers.IO) {
        delay(1000)               // 파일을 읽는 척
        "파일 내용: 안녕하세요"
    }
}

fun main() = runBlocking {
    println("파일 읽는 중...")
    val content = loadFile()
    println(content)
}
```

| 조각 | 뜻 |
| --- | --- |
| `withContext(Dispatchers.IO) { }` | 중괄호 안의 일을 **IO(입출력) 담당 일꾼**에게 맡기고, 끝나면 결과를 들고 돌아와요. |
| `Dispatchers.IO` | 파일, 인터넷, 데이터베이스 같은 **입출력** 작업용 |
| `Dispatchers.Default` | 큰 계산 같은 **CPU를 많이 쓰는** 작업용 |
| `Dispatchers.Main` | 안드로이드의 **화면(메인)** 담당. 화면 변경은 여기서만! (콘솔 프로그램에서는 없어요) |

> 📱 안드로이드에서 "인터넷에서 받아 와서 화면에 보여 주기"는 이렇게 해요.
> `withContext(Dispatchers.IO)`로 받아 오고 → 돌아와서 화면을 바꿔요.

## 4. 코루틴에서 예외 처리

31장의 `try-catch`를 코루틴 안에서도 똑같이 써요.

```kotlin
import kotlinx.coroutines.*

suspend fun fetchData(success: Boolean): String {
    delay(500)
    if (!success) {
        throw Exception("서버 연결 실패")
    }
    return "데이터 도착!"
}

fun main() = runBlocking {
    try {
        println(fetchData(true))
        println(fetchData(false))
    } catch (e: Exception) {
        println("오류: ${e.message}")
    }
}
```

실행 결과:

```
데이터 도착!
오류: 서버 연결 실패
```

## 5. 코루틴 취소하기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        repeat(10) { i ->
            println("다운로드 중... ${(i + 1) * 10}%")
            delay(300)
        }
    }

    delay(1000)       // 1초 뒤에
    job.cancel()      // 취소!
    println("사용자가 다운로드를 취소했어요.")
}
```

실행 결과:

```
다운로드 중... 10%
다운로드 중... 20%
다운로드 중... 30%
다운로드 중... 40%
사용자가 다운로드를 취소했어요.
```

| 조각 | 뜻 |
| --- | --- |
| `val job = launch { }` | `launch`는 **Job**(작업 표)을 돌려줘요. 이걸로 나중에 코루틴을 조종할 수 있어요. |
| `job.cancel()` | 코루틴을 **취소**해요. `delay`에서 기다리던 코루틴이 그 자리에서 멈춰요. |

> 📱 안드로이드에서는 사용자가 화면을 나가면, 그 화면에서 하던 코루틴이 **자동으로 취소**돼요. (43장 ViewModel)

## 6. 시간 제한: `withTimeoutOrNull`

서버가 대답을 안 하면 앱이 계속 기다리기만 할 수는 없어요. **정해진 시간 안에 안 끝나면 포기**하게 할 수 있어요.

```kotlin
import kotlinx.coroutines.*

suspend fun slowSearch(): String {
    delay(3000)
    return "검색 결과"
}

fun main() = runBlocking {
    val fast = withTimeoutOrNull(5000) { slowSearch() }
    println(fast)                                     // 검색 결과

    val result = withTimeoutOrNull(1000) { slowSearch() }
    println(result ?: "시간 초과! 검색을 멈췄어요.")   // 시간 초과! 검색을 멈췄어요.
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `withTimeoutOrNull(1000) { ... }` | 중괄호 안의 일을 **1초까지만** 기다려요. |
| 시간 안에 끝나면 | 중괄호의 결과(`"검색 결과"`)를 돌려줘요. |
| 시간이 지나면 | 하던 일을 **취소**하고 `null`을 돌려줘요. |

결과가 null일 수 있으니까 25장의 `?:`로 "시간 초과일 때 보여 줄 값"을 정하면 편해요.

> 💡 `OrNull`이 없는 `withTimeout(1000) { }`도 있어요. 이건 시간이 지나면 null 대신 `TimeoutCancellationException` 예외를 던져요. 처음에는 `withTimeoutOrNull`이 다루기 쉬워요.

## 7. `awaitAll()`: 여러 개를 한 번에 기다리기

받아 올 게 많으면 `async`를 하나씩 쓰기 힘들어요. 리스트의 `map`으로 한꺼번에 출발시키고 `awaitAll()`로 모두 받아요.

```kotlin
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

suspend fun loadPage(page: Int): String {
    delay(1000)
    return "${page}페이지"
}

fun main() = runBlocking {
    val time = measureTimeMillis {
        val pages = (1..3).map { p -> async { loadPage(p) } }.awaitAll()
        println(pages)
    }
    println("걸린 시간: ${time}ms")
}
```

실행 결과:

```
[1페이지, 2페이지, 3페이지]
걸린 시간: 1013ms
```

### 해석

- `(1..3).map { p -> async { loadPage(p) } }` → 세 페이지를 **동시에** 출발시키고, 번호표(async) 3개가 담긴 리스트를 만들어요.
- `.awaitAll()` → 번호표를 모두 기다렸다가 **결과 리스트**로 바꿔 줘요. 순서는 출발시킨 순서 그대로예요.
- 페이지마다 1초인데 전체도 1초쯤이에요. (시간은 실행할 때마다 조금씩 달라요.)

## 8. 취소돼도 정리는 `finally`에서

코루틴이 취소되면 `delay`에서 기다리던 자리에서 멈춰요. 그래도 "연결 닫기" 같은 **정리 작업**은 꼭 해야 하죠.
31장의 `finally`는 취소될 때도 실행돼요.

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val conn = launch {
        try {
            repeat(10) { i ->
                println("데이터 받는 중 ${i + 1}")
                delay(400)
            }
        } finally {
            println("연결을 닫았어요.")
        }
    }
    delay(1000)
    conn.cancel()
    println("취소 요청")
}
```

실행 결과:

```
데이터 받는 중 1
데이터 받는 중 2
데이터 받는 중 3
취소 요청
연결을 닫았어요.
```

### 해석

- 1초 뒤 `cancel()`을 하면, `delay`에서 기다리던 코루틴이 멈추면서 `finally`로 가요.
- `취소 요청`이 먼저 나오는 이유: `cancel()`은 "그만해"라고 **알리기만** 하고 바로 다음 줄로 가요. 취소된 코루틴은 그다음 차례에 `finally`를 실행해요.
- 취소가 끝날 때까지 기다리고 싶으면 `conn.cancel()` 다음에 `conn.join()`을 쓰세요. (35장)

## 꼭 기억할 것

1. 결과가 필요하면 `async { }` → `.await()`
2. 여러 `async`를 먼저 출발시키고 나중에 `await`하면 **동시에** 진행돼요.
3. 무거운 일은 `withContext(Dispatchers.IO) { }`
4. 코루틴 안에서도 `try-catch`, 취소는 `job.cancel()`
5. `withTimeoutOrNull(밀리초) { }` → 시간 안에 끝나면 결과, 아니면 `null`
6. `리스트.map { async { } }.awaitAll()` → 여러 개를 동시에 출발시키고 결과 리스트로 받기
7. 취소돼도 꼭 해야 하는 정리는 `try { } finally { }`의 `finally`에

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val w = async { ... }` 후 `println(w)` | 번호표가 출력돼요. 결과는 `w.await()` |
| `async { a() }.await()` 를 한 줄씩 차례로 | 출발하자마자 기다려서 동시에 진행되지 않아요. 먼저 다 출발시키고 나중에 `await`! |
| `measureTimeMillis` import 빠뜨림 | `import kotlin.system.measureTimeMillis` |
| 콘솔 프로그램에서 `Dispatchers.Main` | 안드로이드 전용이라 콘솔에서는 에러가 나요. |
| `val r: String = withTimeoutOrNull(...) { }` | 시간 초과면 null이라 `String?`이에요. `?:`로 기본값을 주세요. |
| `map { loadPage(it) }` 로 동시에 될 거라 기대 | `async`로 감싸지 않으면 하나씩 차례대로 기다려요. → `map { async { loadPage(it) } }.awaitAll()` |
| `cancel()` 바로 다음 줄에서 정리가 끝났다고 생각함 | `cancel()`은 알리기만 해요. 끝날 때까지 기다리려면 `join()`까지 하세요. |

## 연습 문제 정답

### 연습 1. `async`로 두 값 받아 더하기

```kotlin
import kotlinx.coroutines.*

suspend fun getPriceA(): Int {
    delay(1000)
    return 3000
}

suspend fun getPriceB(): Int {
    delay(1500)
    return 4500
}

fun main() = runBlocking {
    val a = async { getPriceA() }
    val b = async { getPriceB() }
    println("합계: ${a.await() + b.await()}원")   // 합계: 7500원 (약 1.5초)
}
```

### 연습 2. 시간 비교하기

```kotlin
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

suspend fun slowSquare(n: Int): Int {
    delay(500)
    return n * n
}

fun main() = runBlocking {
    val time1 = measureTimeMillis {
        val results = listOf(1, 2, 3, 4).map { slowSquare(it) }
        println(results)
    }
    println("차례대로: ${time1}ms")   // 약 2000ms

    val time2 = measureTimeMillis {
        val results = listOf(1, 2, 3, 4)
            .map { async { slowSquare(it) } }
            .map { it.await() }
        println(results)
    }
    println("동시에: ${time2}ms")     // 약 500ms
}
```

해석: 첫 번째 `map`으로 `async` 번호표 4장을 **한꺼번에** 받고, 두 번째 `map`에서 하나씩 `await`해요.

### 연습 3. `withContext`로 데이터 불러오기

```kotlin
import kotlinx.coroutines.*

suspend fun loadUser(id: Int): String {
    return withContext(Dispatchers.IO) {
        delay(800)
        "사용자$id"
    }
}

fun main() = runBlocking {
    println("불러오는 중...")
    val user = loadUser(7)
    println("불러온 사용자: $user")
}
```

### 연습 4. 실패해도 다시 시도하기

```kotlin
import kotlinx.coroutines.*

var tryCount = 0

suspend fun unstableRequest(): String {
    delay(300)
    tryCount++
    if (tryCount < 3) {
        throw Exception("${tryCount}번째 시도 실패")
    }
    return "성공! (${tryCount}번째 시도)"
}

fun main() = runBlocking {
    repeat(5) {
        try {
            println(unstableRequest())
            return@runBlocking
        } catch (e: Exception) {
            println(e.message)
        }
    }
}
```

실행 결과:

```
1번째 시도 실패
2번째 시도 실패
성공! (3번째 시도)
```

`return@runBlocking`은 "`runBlocking` 블록을 여기서 끝내라"는 뜻이에요. 성공하면 더 시도하지 않아요.

### 연습 5. (도전) 시간이 오래 걸리면 취소하기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        var seconds = 0
        while (true) {
            delay(1000)
            seconds++
            println("${seconds}초째 응답 기다리는 중...")
        }
    }
    delay(3500)
    job.cancel()
    println("응답이 너무 늦어서 취소했어요.")
}
```

### 연습 6. 시간 제한 걸기

```kotlin
import kotlinx.coroutines.*

suspend fun request(name: String, millis: Long): String {
    delay(millis)
    return "$name 응답 도착"
}

fun main() = runBlocking {
    val a = withTimeoutOrNull(2000) { request("서버A", 1000) }
    println(a ?: "서버A 시간 초과")

    val b = withTimeoutOrNull(2000) { request("서버B", 3000) }
    println(b ?: "서버B 시간 초과")
}
```

실행 결과:

```
서버A 응답 도착
서버B 시간 초과
```

서버B는 3초가 걸려서 2초 제한에 걸려요. 그래서 1초 + 2초, 전체는 3초쯤 걸려요.

### 연습 7. 가게 4곳 가격 한꺼번에 받기

```kotlin
import kotlinx.coroutines.*
import kotlin.system.measureTimeMillis

suspend fun getPrice(shop: String): Int {
    delay(1000)
    return when (shop) {
        "편의점" -> 1500
        "마트" -> 1200
        "시장" -> 1000
        else -> 1800
    }
}

fun main() = runBlocking {
    val shops = listOf("편의점", "마트", "시장", "백화점")
    val time = measureTimeMillis {
        val prices = shops.map { s -> async { getPrice(s) } }.awaitAll()
        println("가격: $prices")
        println("가장 싼 가격: ${prices.min()}원")
    }
    println("걸린 시간: 약 ${time / 1000}초")
}
```

실행 결과:

```
가격: [1500, 1200, 1000, 1800]
가장 싼 가격: 1000원
걸린 시간: 약 1초
```

### 연습 8. (도전) 취소돼도 임시 파일 지우기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val download = launch {
        try {
            repeat(10) { i ->
                println("다운로드 ${(i + 1) * 10}%")
                delay(500)
            }
            println("다운로드 완료!")
        } finally {
            println("임시 파일을 지웠어요.")
        }
    }
    delay(1200)
    download.cancel()
    download.join()
    println("다운로드를 취소했어요.")
}
```

실행 결과:

```
다운로드 10%
다운로드 20%
다운로드 30%
임시 파일을 지웠어요.
다운로드를 취소했어요.
```

`join()`으로 취소가 끝날 때까지 기다렸기 때문에 `임시 파일을 지웠어요.`가 **먼저** 나와요. 본문 8번과 순서를 비교해 보세요.
취소돼서 `다운로드 완료!`는 출력되지 않아요.
