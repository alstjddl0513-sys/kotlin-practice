# Chapter 33. 확장 함수와 스코프 함수

## 이번 장에서 배울 것

- 이미 있는 클래스에 내 함수를 붙이는 **확장 함수**
- 코드를 짧고 읽기 좋게 만드는 **스코프 함수** `let`, `apply`, `also`, `run`
- 함수 대신 프로퍼티처럼 붙이는 **확장 프로퍼티**
- 조건에 맞을 때만 값을 남기는 **`takeIf`**
- `?.let`과 `?:`를 함께 써서 **null일 때 대신할 값** 정하기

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

## 3. 확장 프로퍼티

괄호 없이 `"코틀린".lastChar`처럼 **프로퍼티 모양**으로 붙일 수도 있어요.

```kotlin
val String.lastChar: Char
    get() = this[length - 1]

val Int.isPositive: Boolean
    get() = this > 0

fun main() {
    println("코틀린".lastChar)   // 린
    println((-5).isPositive)     // false
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `val String.lastChar: Char` | `String`에 `Char` 자료형의 `lastChar` 프로퍼티를 붙여요. |
| `get() = ...` | 이 프로퍼티를 꺼낼 때마다 계산할 내용이에요. 값을 저장해 두는 게 아니라 **꺼낼 때마다 계산**해요. |
| `(-5).isPositive` | 음수에 점을 찍을 때는 괄호로 감싸요. `-5.isPositive`는 `-(5.isPositive)`로 읽혀서 에러가 나요. |

> 💡 함수로 쓸지 프로퍼티로 쓸지 헷갈리면: "**~의 무엇**"(마지막 글자, 양수인지)처럼 **성질**이면 프로퍼티, "**~해라**"(소리쳐라)처럼 **동작**이면 함수로 만드는 경우가 많아요.

## 4. `takeIf`: 조건에 맞을 때만 남기기

`takeIf { 조건 }`은 조건이 참이면 **그 값을 그대로**, 거짓이면 **`null`**을 돌려줘요.

```kotlin
val age = "25".toIntOrNull()?.takeIf { it in 1..120 }
println(age)        // 25

val wrong = "300".toIntOrNull()?.takeIf { it in 1..120 }
println(wrong)      // null  ← 숫자는 맞지만 범위 밖이라서
```

### 해석

- `"300".toIntOrNull()` → `300`
- `?.takeIf { it in 1..120 }` → 300은 범위 밖이니까 `null`
- "숫자가 아니면 null", "범위 밖이어도 null"을 **한 줄로** 처리했어요.
- `takeIf`도 null이 될 수 있으니까 결과 자료형은 `Int?`예요.

## 5. `?.let`과 `?:` 함께 쓰기

`?.let`은 마지막 줄을 돌려주고, null이면 `let`이 실행되지 않아서 **결과도 null**이에요.
그래서 25장의 `?:`를 붙이면 "null일 때 대신할 값"을 정할 수 있어요.

```kotlin
fun greet(name: String?): String {
    return name?.let { "안녕하세요, ${it}님!" } ?: "안녕하세요, 손님!"
}

fun main() {
    println(greet("민수"))   // 안녕하세요, 민수님!
    println(greet(null))     // 안녕하세요, 손님!
}
```

### 해석

- `name`이 `"민수"` → `let`이 실행돼서 `"안녕하세요, 민수님!"`
- `name`이 `null` → `let`을 건너뛰고 결과가 `null` → `?:` 오른쪽 `"안녕하세요, 손님!"`

`toIntOrNull()`, `takeIf`처럼 null을 돌려줄 수 있는 함수 뒤에 붙이면 "성공하면 이것, 아니면 저것"도 한 줄이에요.

```kotlin
val input = "abc"
val message2 = input.toIntOrNull()?.let { "입력한 숫자: $it" } ?: "숫자가 아니에요"
println(message2)   // 숫자가 아니에요
```

> ⚠️ 한 줄에 `?.`, `let`, `?:`가 너무 많이 붙으면 오히려 읽기 어려워요. 헷갈리면 `if (x != null) { } else { }`로 풀어 써도 괜찮아요.

## 꼭 기억할 것

1. 확장 함수: `fun 클래스.함수이름() { this 사용 }` → `값.함수이름()`
2. null이 아닐 때만 실행: `x?.let { it 사용 }`
3. 만들면서 설정: `객체().apply { 프로퍼티 = 값 }`
4. 확장 프로퍼티: `val 클래스.이름: 자료형 get() = 계산` → `값.이름` (괄호 없음)
5. `값.takeIf { 조건 }` → 조건이 참이면 값, 거짓이면 `null`
6. `x?.let { ... } ?: 대신할값` → null일 때의 결과까지 한 번에

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `name.let { it.length }` (name이 `String?`) | `?.`를 빼먹으면 `it`이 null일 수 있어요. → `name?.let` |
| `apply` 안에서 `it.name = ...` | `apply`는 `this`예요. → `name = ...` |
| `val x = Profile().apply { ... "결과" }` 로 문자열 기대 | `apply`는 객체를 돌려줘요. 결과값이 필요하면 `run` |
| 확장 함수에서 `this`를 빼먹고 헷갈림 | `this`는 생략할 수 있지만, 헷갈리면 써 주세요. |
| 바깥에 `val name`이 있는데 `apply { name = ... }` | `apply` 안의 `name`이 객체의 프로퍼티가 아니라 **바깥 변수**를 가리켜요. 이름을 다르게 짓거나 `this.name`이라고 쓰세요. |
| `"코틀린".lastChar()` (확장 프로퍼티) | 프로퍼티는 괄호 없이 써요. → `"코틀린".lastChar` |
| `-5.isPositive` | `-(5.isPositive)`로 읽혀서 에러예요. → `(-5).isPositive` |
| `val n: Int = x.takeIf { it > 0 }` | `takeIf`는 null을 돌려줄 수 있어서 `Int?`예요. `?:`로 기본값을 주거나 `Int?`로 받으세요. |
| `?.let { println(it) } ?: "없음"` 결과를 기대 | `println`의 결과는 값이 아니에요(`Unit`). `let` 마지막 줄을 돌려줄 **값**으로 쓰세요. |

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

### 연습 6. `takeIf`로 올바른 나이만 고르기

```kotlin
fun main() {
    val inputs = listOf("15", "-3", "abc", "40", "200")
    for (text in inputs) {
        val age = text.toIntOrNull()?.takeIf { it in 1..120 }
        if (age == null) {
            println("'$text' → 올바른 나이가 아니에요")
        } else {
            println("'$text' → ${age}살 등록")
        }
    }
}
```

실행 결과:

```
'15' → 15살 등록
'-3' → 올바른 나이가 아니에요
'abc' → 올바른 나이가 아니에요
'40' → 40살 등록
'200' → 올바른 나이가 아니에요
```

`"abc"`는 `toIntOrNull()`에서, `"-3"`과 `"200"`은 `takeIf`에서 `null`이 돼요.

### 연습 7. 확장 프로퍼티 만들기

```kotlin
val String.isPalindrome: Boolean
    get() = this == this.reversed()

val Int.isAdultAge: Boolean
    get() = this >= 19

fun main() {
    println("토마토".isPalindrome)   // true
    println("코틀린".isPalindrome)   // false
    println(20.isAdultAge)          // true
    println(15.isAdultAge)          // false
}
```

`reversed()`는 글자 순서를 거꾸로 뒤집은 문자열을 돌려줘요. 거꾸로 해도 같으면 **회문**(앞뒤가 같은 말)이에요.

### 연습 8. `?.let ?:`로 인사말 만들기

```kotlin
fun greet(name: String?): String {
    return name?.takeIf { it.isNotBlank() }?.let { "안녕하세요, ${it}님!" } ?: "안녕하세요, 손님!"
}

fun main() {
    println(greet("민수"))   // 안녕하세요, 민수님!
    println(greet(null))     // 안녕하세요, 손님!
    println(greet("  "))     // 안녕하세요, 손님!
}
```

공백뿐인 이름은 `takeIf { it.isNotBlank() }`에서 `null`이 돼서 손님 인사가 나와요.

> 연습장에서는 따라 쓰기 8에서 이미 `greet`를 만들었으니 새로 만들지 말고 그 함수를 고치세요.
