# Chapter 33. 확장 함수와 스코프 함수

## 이번 장에서 배울 것

- 이미 있는 클래스에 내 함수를 붙이는 **확장 함수**
- 코드를 짧고 읽기 좋게 만드는 **스코프 함수** `let`, `apply`, `also`, `run`

## 1. 확장 함수

`String`에 "끝에 느낌표를 붙이는" 기능이 있으면 좋겠다고 생각해 보세요.
`String`은 코틀린이 만든 클래스라 우리가 직접 고칠 수 없어요. 하지만 **확장 함수**로 기능을 붙일 수 있어요.

```kotlin
fun String.shout(): String {
    return this.uppercase() + "!"
}

fun main() {
    println("hello".shout())   // HELLO!
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `fun String.shout()` | `String`에 `shout`라는 함수를 **붙여요**. 함수 이름 앞에 `클래스이름.`을 써요. |
| `this` | 이 함수를 부른 **그 값**이에요. `"hello".shout()`이면 `this`는 `"hello"`예요. |
| `"hello".shout()` | 원래 `String`에 있던 기능처럼 점을 찍어서 불러요. |

`this.`은 생략할 수 있어요.

```kotlin
fun String.shout() = uppercase() + "!"
fun Int.isEven() = this % 2 == 0
fun Int.toWon() = "${this}원"

fun main() {
    println(7.isEven())      // false
    println(3000.toWon())    // 3000원
}
```

> 💡 원래 클래스가 진짜로 바뀌는 건 아니에요. "`String`을 받는 함수"를 점 찍는 모양으로 쓸 수 있게 해 주는 거예요.
> `isEven(7)` 대신 `7.isEven()`처럼 읽기 쉽게 쓰려고 써요. 안드로이드 라이브러리에도 확장 함수가 아주 많아요.

## 2. 스코프 함수

스코프 함수는 **객체 하나를 놓고 여러 가지 일을 할 때** 코드를 깔끔하게 만들어 줘요.
종류가 여러 개라 헷갈리는데, 처음에는 **이 세 가지만** 기억하면 충분해요.

| 함수 | 언제 쓰나 | 안에서 객체를 부르는 이름 |
| --- | --- | --- |
| `?.let { }` | **null이 아닐 때만** 무언가 하기 | `it` |
| `apply { }` | 객체를 만들면서 **값 설정하기** | `this` (생략 가능) |
| `also { }` | 하던 일은 그대로 두고 **덤으로** 무언가 하기 (출력, 기록) | `it` |

### `?.let`: null이 아닐 때만 실행 ⭐ 가장 많이 써요

```kotlin
val name: String? = "민수"

name?.let {
    println("이름: $it")
    println("글자 수: ${it.length}")
}
```

- `name`이 null이 **아니면** → 중괄호 안이 실행돼요. `it`은 null이 아닌 `String`이에요.
- `name`이 null이면 → `?.` 때문에 통째로 건너뛰어요.

25장의 `if (name != null) { ... }`와 같은 뜻이에요.

```kotlin
val input = "42"
input.toIntOrNull()?.let { number ->
    println("두 배: ${number * 2}")   // 두 배: 84
}
```

`it` 대신 `number ->`처럼 이름을 붙여 줄 수도 있어요. (26장 람다)

### `apply`: 만들면서 설정하기

```kotlin
class Profile {
    var name = ""
    var age = 0
    var city = ""
}

fun main() {
    val profile = Profile().apply {
        name = "민수"
        age = 20
        city = "서울"
    }
    println("${profile.name}, ${profile.age}살, ${profile.city}")
}
```

- `apply` 안에서는 `profile.name` 대신 그냥 `name`이라고 쓸 수 있어요. (`this`가 생략된 것)
- `apply`는 **객체 자기 자신을 돌려줘요.** 그래서 설정을 마친 객체가 `profile`에 들어가요.

`apply`가 없으면 이렇게 써야 해요.

```kotlin
val profile = Profile()
profile.name = "민수"
profile.age = 20
profile.city = "서울"
```

### `also`: 덤으로 무언가 하기

```kotlin
val numbers = mutableListOf(1, 2, 3)
    .also { println("처음 리스트: $it") }

numbers.add(4)
```

- `also`는 객체를 그대로 돌려주면서, 중간에 **출력이나 기록** 같은 일을 끼워 넣을 때 써요.

### `run`: 계산해서 결과 내기 (참고)

```kotlin
val message = Profile().run {
    name = "영희"
    age = 22
    "$name 님은 ${age}살"     // ← 마지막 줄이 결과
}
println(message)   // 영희 님은 22살
```

`run`은 `apply`와 비슷하지만, 객체가 아니라 **마지막 줄의 값**을 돌려줘요.

## 스코프 함수 한눈에 정리

| 함수 | 객체 부르는 이름 | 돌려주는 것 | 한 줄 요약 |
| --- | --- | --- | --- |
| `let` | `it` | 마지막 줄 | null 검사와 함께 (`?.let`) |
| `apply` | `this` | **객체 자신** | 설정하기 |
| `also` | `it` | **객체 자신** | 덤으로 출력·기록 |
| `run` | `this` | 마지막 줄 | 설정하고 결과 계산 |

> 💡 외우려고 애쓰지 마세요. 처음엔 `?.let`과 `apply`만 써도 충분해요. 안드로이드 코드에서 자주 보다 보면 자연스럽게 익숙해져요.

## 꼭 기억할 것

1. 확장 함수: `fun 클래스.함수이름() { this 사용 }` → `값.함수이름()`
2. null이 아닐 때만 실행: `x?.let { it 사용 }`
3. 만들면서 설정: `객체().apply { 프로퍼티 = 값 }`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `name.let { it.length }` (name이 `String?`) | `?.`를 빼먹으면 `it`이 null일 수 있어요. → `name?.let` |
| `apply` 안에서 `it.name = ...` | `apply`는 `this`예요. → `name = ...` |
| `val x = Profile().apply { ... "결과" }` 로 문자열 기대 | `apply`는 객체를 돌려줘요. 결과값이 필요하면 `run` |
| 확장 함수에서 `this`를 빼먹고 헷갈림 | `this`는 생략할 수 있지만, 헷갈리면 써 주세요. |
| 바깥에 `val name`이 있는데 `apply { name = ... }` | `apply` 안의 `name`이 객체의 프로퍼티가 아니라 **바깥 변수**를 가리켜요. 이름을 다르게 짓거나 `this.name`이라고 쓰세요. |

## 연습 문제 정답

### 연습 1. 확장 함수 만들기

```kotlin
fun Int.square() = this * this
fun String.firstChar() = this[0]
fun Int.isAdult() = this >= 19

fun main() {
    println(5.square())          // 25
    println("코틀린".firstChar()) // 코
    println(17.isAdult())        // false
}
```

### 연습 2. 리스트 확장 함수

```kotlin
fun List<Int>.average2(): Double {
    if (isEmpty()) return 0.0
    return sum().toDouble() / size
}

fun main() {
    println(listOf(80, 90, 100).average2())   // 90.0
    println(listOf<Int>().average2())          // 0.0
}
```

### 연습 3. `?.let`으로 null 처리

```kotlin
val inputs = listOf("10", "abc", "25")
for (text in inputs) {
    text.toIntOrNull()?.let {
        println("$text → ${it * 10}")
    }
}
// 10 → 100
// 25 → 250
```

### 연습 4. `apply`로 객체 설정

```kotlin
class Pizza {
    var size = "M"
    var cheese = false
    var toppings = mutableListOf<String>()
}

fun main() {
    val myPizza = Pizza().apply {
        size = "L"
        cheese = true
        toppings.add("페퍼로니")
        toppings.add("올리브")
    }
    println("${myPizza.size} / 치즈: ${myPizza.cheese} / 토핑: ${myPizza.toppings}")
    // L / 치즈: true / 토핑: [페퍼로니, 올리브]
}
```

### 연습 5. `also`로 중간 확인

```kotlin
val result = listOf(5, 12, 8, 20)
    .filter { it > 6 }
    .also { println("걸러낸 값: $it") }
    .map { it * 2 }
println("최종: $result")
// 걸러낸 값: [12, 8, 20]
// 최종: [24, 16, 40]
```
