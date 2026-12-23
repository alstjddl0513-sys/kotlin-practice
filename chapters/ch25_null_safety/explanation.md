# Chapter 25. null 안전성

## 이번 장에서 배울 것

- "값이 없음"을 뜻하는 **`null`**
- null이 들어갈 수 있는 자료형 `String?`
- null을 안전하게 다루는 `?.`, `?:`, `if (x != null)`
- 잘못된 입력에도 멈추지 않는 `toIntOrNull()`
- "없을 수도 있는 결과"를 돌려주는 함수 (`Int?` 반환)
- `?:` 뒤에 `continue`, `return` 쓰기
- `List<String?>`와 `List<String>?`의 차이

## null이란?

`null`은 "**값이 없다**"는 뜻이에요. 0이나 빈 문자열 `""`과는 달라요.

| 값 | 뜻 |
| --- | --- |
| `0` | 숫자 0이 **있음** |
| `""` | 글자가 0개인 문자열이 **있음** |
| `null` | 아무것도 **없음** |

24장에서 Map에 없는 키를 찾았을 때 `null`이 나왔죠? 이렇게 "찾았는데 없을 수도 있는" 상황에서 null이 나와요.

## 1. 코틀린은 null을 조심해요

다른 언어들은 null 때문에 프로그램이 갑자기 멈추는 일이 정말 많아요.
그래서 코틀린은 **기본적으로 변수에 null을 못 넣게** 막아 놨어요.

```kotlin
val name: String = null    // ❌ 에러! String 에는 null 을 넣을 수 없어요.
```

## 2. `?`를 붙이면 null을 넣을 수 있어요

```kotlin
val name: String? = null   // ⭕ String? 는 "String 이거나 null"
```

| 자료형 | 넣을 수 있는 것 |
| --- | --- |
| `String` | 문자열만 |
| `String?` | 문자열 **또는 null** |
| `Int?` | 정수 **또는 null** |

## 3. null일 수도 있는 값은 그냥 못 써요

```kotlin
val name: String? = null
println(name.length)   // ❌ 에러! name 이 null 이면 길이를 셀 수 없잖아요.
```

코틀린은 "**null일 수도 있으니 먼저 확인해!**"라고 실행 **전에** 미리 알려 줘요.
null을 안전하게 다루는 방법은 세 가지예요.

### 방법 ① `if (x != null)` 로 확인하기

```kotlin
val name: String? = "민수"

if (name != null) {
    println(name.length)   // ⭕ 이 안에서는 name 이 null 이 아닌 게 확실해요
} else {
    println("이름이 없어요.")
}
```

`if`로 null이 아닌 걸 확인하면, 그 중괄호 안에서는 코틀린이 알아서 `String`으로 취급해 줘요. (**스마트 캐스트**라고 해요)

### 방법 ② `?.` 안전 호출

```kotlin
val name: String? = null
println(name?.length)   // null   ← 에러 대신 null
```

`?.`은 "**null이 아니면 실행하고, null이면 그냥 null을 줘**"라는 뜻이에요.

### 방법 ③ `?:` 엘비스 연산자 (기본값 정하기)

```kotlin
val name: String? = null
val length = name?.length ?: 0
println(length)   // 0
```

`?:`는 "**왼쪽이 null이면 오른쪽 값을 써**"라는 뜻이에요.

- `name?.length` → `null`
- `null ?: 0` → `0`

> 💡 `?:`를 옆으로 눕혀 보면 엘비스 프레슬리의 머리 모양 같다고 해서 엘비스 연산자라고 불러요.

### 정리

| 쓰는 법 | 뜻 | `name`이 `"민수"`일 때 | `name`이 `null`일 때 |
| --- | --- | --- | --- |
| `name?.length` | null이면 null | `2` | `null` |
| `name?.length ?: 0` | null이면 0 | `2` | `0` |
| `name ?: "손님"` | null이면 "손님" | `"민수"` | `"손님"` |

## 4. `!!`는 되도록 쓰지 마세요

```kotlin
val name: String? = null
println(name!!.length)   // 💥 실행 중 NullPointerException 에러!
```

`!!`는 "**null 아니라고 내가 장담할게!**"라는 뜻이에요. 장담이 틀리면 프로그램이 멈춰요.
초보 때는 `!!` 대신 `if`, `?.`, `?:`를 쓰세요.

## 5. `toIntOrNull()`: 잘못된 입력 처리하기 ⭐

08장에서 숫자 대신 `"abc"`를 입력하면 `toInt()`가 에러를 내며 프로그램이 멈췄죠?
`toIntOrNull()`은 숫자로 바꿀 수 없으면 에러 대신 **null**을 줘요.

```kotlin
println("25".toIntOrNull())    // 25
println("abc".toIntOrNull())   // null
```

### 올바른 숫자를 입력할 때까지 다시 묻기

```kotlin
fun readInt(message: String): Int {
    while (true) {
        print(message)
        val number = readln().toIntOrNull()
        if (number != null) {
            return number
        }
        println("숫자를 입력해 주세요!")
    }
}

fun main() {
    val age = readInt("나이: ")
    println("내년에는 ${age + 1}살")
}
```

실행 화면:

```
나이: 스무살
숫자를 입력해 주세요!
나이: 20
내년에는 21살
```

이제 사용자가 무엇을 입력해도 프로그램이 멈추지 않아요!
`toDoubleOrNull()`도 같은 방식이에요.

```kotlin
println("172.5".toDoubleOrNull())      // 172.5
println("키".toDoubleOrNull() ?: 0.0)  // 0.0
```

## 6. null 을 돌려주는 함수 만들기

"결과가 없을 수도 있는" 함수는 반환 자료형에 `?`를 붙이고, 결과가 없을 때 `null`을 돌려줘요.

```kotlin
fun safeDivide(a: Int, b: Int): Int? {
    if (b == 0) {
        return null      // 0으로는 나눌 수 없으니 "결과 없음"
    }
    return a / b
}

fun main() {
    println(safeDivide(10, 2) ?: "나눌 수 없어요")   // 5
    println(safeDivide(10, 0) ?: "나눌 수 없어요")   // 나눌 수 없어요
}
```

코틀린이 만든 `toIntOrNull()`, `map[키]`, `getOrNull()`(22장)도 모두 이런 모양이에요. 이름에 `OrNull`이 붙어 있으면 "**실패하면 null을 줘요**"라는 뜻이에요.

## 7. `?:` 뒤에 `continue`, `return` 쓰기

`?:` 오른쪽에는 값뿐 아니라 **`continue`, `break`, `return`** 도 쓸 수 있어요. "null이면 여기서 그만"을 한 줄로 쓸 수 있어요.

```kotlin
val inputs = listOf("10", "abc", "25", "", "7")
var sum = 0
for (text in inputs) {
    val number = text.toIntOrNull() ?: continue   // 숫자가 아니면 다음 차례로
    sum += number                                  // 여기서 number 는 Int (null 아님!)
}
println(sum)   // 42
```

`?: continue` 덕분에 그 아래에서 `number`는 확실히 `Int`예요. `if (number != null) { ... }`로 감싸지 않아도 돼요.

함수 안에서는 `?: return`으로 "null이면 함수를 끝내라"를 쓸 수 있어요.

```kotlin
fun printPrice(prices: Map<String, Int>, menu: String) {
    val price = prices[menu] ?: return   // 없는 메뉴면 아무것도 안 하고 끝
    println("$menu: ${price}원")
}
```

## 8. `List<String?>` 와 `List<String>?` 는 달라요

`?`가 **어디에** 붙었는지 잘 봐야 해요.

| 자료형 | 뜻 | 예 |
| --- | --- | --- |
| `List<String?>` | 리스트는 꼭 있고, **안의 값**이 null일 수 있어요. | `listOf("코틀린", null)` |
| `List<String>?` | 안의 값은 null이 아니지만, **리스트 자체**가 없을 수 있어요. | `null` 또는 `listOf("코틀린")` |

`?`는 바로 **앞에 있는 것**에 붙어요. `String?`면 문자열이 null일 수 있고, `List<...>?`면 리스트가 null일 수 있어요.

## 꼭 기억할 것

1. `null` = 값이 없음. 자료형 뒤에 `?`를 붙여야 넣을 수 있어요.
2. null일 수도 있으면 `if (x != null)`, `x?.기능`, `x ?: 기본값`으로 다뤄요.
3. `!!`는 피하세요.
4. 입력은 `readln().toIntOrNull()`로 받으면 안전해요.
5. 결과가 없을 수도 있는 함수는 `: Int?`처럼 반환하고, 없으면 `return null`
6. `?: continue`, `?: return`으로 "null이면 그만"을 한 줄로 써요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val x: Int = readln().toIntOrNull()` | 결과가 `Int?`예요. → `Int?`로 받거나 `?: 0`을 붙여요. |
| `x?.length + 1` | `x?.length`가 null일 수 있어서 더할 수 없어요. → `(x?.length ?: 0) + 1` |
| `if (x == null) { println(x.length) }` | 조건이 반대예요. null이 **아닐 때** 써야 해요. |
| `name!!` 남발 | null이면 프로그램이 멈춰요. |
| `fun f(): Int { return null }` | 반환 자료형에 `?`가 없으면 null을 돌려줄 수 없어요. → `: Int?` |
| `List<String>`에 `null`을 넣으려 함 | 안의 값이 null일 수 있으면 `List<String?>` |

## 연습 문제 정답

### 연습 1. 엘비스 연산자로 기본값 정하기

```kotlin
val nickname: String? = null
val display = nickname ?: "익명"
println("안녕하세요, ${display}님!")   // 안녕하세요, 익명님!
```

### 연습 2. Map 값이 없을 때 처리하기

```kotlin
val prices = mapOf("김밥" to 3000, "라면" to 4000)
print("메뉴: ")
val menu = readln()
val price = prices[menu]
if (price != null) {
    println("${menu}은(는) ${price}원이에요.")
} else {
    println("없는 메뉴예요.")
}
```

엘비스 연산자로 짧게:

```kotlin
val prices = mapOf("김밥" to 3000, "라면" to 4000)
val price = prices["피자"] ?: 0
println(price)   // 0
```

### 연습 3. 안전한 숫자 입력 함수

```kotlin
fun readInt(message: String): Int {
    while (true) {
        print(message)
        val number = readln().toIntOrNull()
        if (number != null) {
            return number
        }
        println("숫자를 입력해 주세요!")
    }
}

fun main() {
    val a = readInt("첫 번째 숫자: ")
    val b = readInt("두 번째 숫자: ")
    println("합: ${a + b}")
}
```

### 연습 4. 숫자만 골라 더하기

```kotlin
val inputs = listOf("10", "abc", "25", "", "7")
var sum = 0
for (text in inputs) {
    val number = text.toIntOrNull()
    if (number != null) {
        sum += number
    }
}
println("숫자만 더하면: $sum")   // 숫자만 더하면: 42
```

### 연습 5. 안전 호출로 글자 수 출력

```kotlin
val words = listOf("코틀린", null, "안드로이드")
for (word in words) {
    println(word?.length ?: 0)
}
// 3
// 0
// 5
```

`listOf("코틀린", null, "안드로이드")`는 `List<String?>`이에요. null이 섞여 있는 리스트예요.

### 연습 6. `?: continue` 로 숫자만 더하기

```kotlin
val inputs = listOf("3", "사과", "12", "4.5", "5")
var sum = 0
for (text in inputs) {
    val number = text.toIntOrNull() ?: continue
    sum += number
}
println("합계: $sum")   // 합계: 20
```

`"4.5"`는 정수가 아니라서 `toIntOrNull()`이 `null`을 주고 건너뛰어요.

### 연습 7. null 을 돌려주는 나누기 함수

```kotlin
fun safeDivide(a: Int, b: Int): Int? {
    if (b == 0) {
        return null
    }
    return a / b
}

fun main() {
    println(safeDivide(20, 4) ?: "나눌 수 없어요")   // 5
    println(safeDivide(7, 0) ?: "나눌 수 없어요")    // 나눌 수 없어요
}
```

> 연습장에서는 따라 쓰기 6에서 이미 `safeDivide`를 만들었으니 호출만 하세요.

### 연습 8. 키를 안전하게 입력받기

```kotlin
fun readHeight(): Double {
    while (true) {
        print("키(cm): ")
        val height = readln().toDoubleOrNull()
        if (height != null && height > 0) {
            return height
        }
        println("0보다 큰 숫자를 입력해 주세요!")
    }
}

fun main() {
    val height = readHeight()
    println("${height / 100}m 예요.")
}
```

`height != null`을 `&&` **왼쪽**에 두었기 때문에, 오른쪽 `height > 0`에서는 `height`가 null이 아닌 게 확실해요. (09장의 짧은 계산 + 스마트 캐스트)
