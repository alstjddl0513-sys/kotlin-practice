# Chapter 08. 형 변환

## 이번 장에서 배울 것

- 문자열을 숫자로 바꾸기 `toInt()`, `toDouble()`
- 숫자를 문자열로 바꾸기 `toString()`
- 정수 ↔ 실수 바꾸기
- 입력받은 숫자로 계산하기
- 소수점 버리기 vs 반올림 `roundToInt()`
- 띄어쓰기가 섞인 입력을 숫자로 바꾸기 `trim().toInt()`
- 큰 수를 바꾸는 `toLong()`

## 형 변환이란?

값의 **자료형을 다른 자료형으로 바꾸는 것**이에요.
07장에서 `readln()`은 항상 문자열을 준다고 했죠? 그래서 숫자로 계산하려면 바꿔 줘야 해요.

## 1. 문자열 → 숫자

```kotlin
val text = "20"
val number = text.toInt()
println(number + 1)   // 21
```

| 쓰는 법 | 하는 일 | 예시 |
| --- | --- | --- |
| `.toInt()` | 문자열을 정수로 | `"20".toInt()` → `20` |
| `.toDouble()` | 문자열을 실수로 | `"3.5".toDouble()` → `3.5` |

## 2. 입력받은 숫자로 계산하기 ⭐

```kotlin
print("나이를 입력하세요: ")
val age = readln().toInt()
println("내년에는 ${age + 1}살이에요.")
```

### `val age = readln().toInt()` 해석

이 줄은 **왼쪽에서 오른쪽으로** 차례대로 일어나요.

1. `readln()` → 사용자가 `20`을 입력하면 문자열 `"20"`이 돼요.
2. `.toInt()` → 그 `"20"`을 정수 `20`으로 바꿔요.
3. `val age =` → 정수 `20`을 `age`에 넣어요.

점(`.`)으로 기능을 이어 붙여 쓰는 걸 많이 하니 익숙해지세요.

## 3. 숫자 → 문자열

```kotlin
val score = 100
val text = score.toString()   // "100"
println(text + "점")          // 100점
```

## 4. 정수 ↔ 실수

```kotlin
val a = 7
println(a.toDouble())    // 7.0

val b = 3.9
println(b.toInt())       // 3   ← 반올림이 아니라 소수점 아래를 버려요!
```

05장의 정수 나누기 문제도 이렇게 해결할 수 있어요.

```kotlin
val total = 175
val count = 2
println(total / count)              // 87
println(total.toDouble() / count)   // 87.5
```

## ⚠️ 숫자로 바꿀 수 없는 문자열

```kotlin
"abc".toInt()    // ❌ 실행 중 에러!
"3.5".toInt()    // ❌ 소수점이 있으면 toInt()는 안 돼요. toDouble()을 쓰세요.
" 20".toInt()    // ❌ 띄어쓰기가 있어도 안 돼요.
```

실행하면 이런 에러가 나요.

```
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
```

해석: "숫자 형식(Number Format)이 아니라서 바꿀 수 없어요. 입력된 문자열은 "abc"예요."

> 숫자를 입력해야 하는 곳에 글자를 입력하면 프로그램이 멈춰요.
> 이걸 안전하게 처리하는 방법(`toIntOrNull()`)은 25장 null 안전성에서 배워요. 지금은 숫자를 잘 입력해 주세요!

## 5. 띄어쓰기가 섞인 입력: `trim()` 먼저!

07장에서 배운 `trim()`을 기억하나요? 사용자가 실수로 `  15 `처럼 앞뒤에 띄어쓰기를 넣으면 `toInt()`가 에러를 내요.
**먼저 `trim()`으로 띄어쓰기를 지우고 나서** 숫자로 바꾸면 안전해요.

```kotlin
print("사과 몇 개 살래요? ")
val apples = readln().trim().toInt()
println("${apples * 1200}원이에요.")
```

`readln().trim().toInt()`도 왼쪽부터 차례대로예요.

1. `readln()` → `"  15 "`
2. `.trim()` → `"15"`
3. `.toInt()` → `15`

순서가 바뀌면 안 돼요. `readln().toInt().trim()`은 이미 `toInt()`에서 에러가 나고, 숫자에는 `trim()` 기능도 없어요.

## 6. 소수점 버리기 vs 반올림

`toInt()`는 소수점 아래를 **버려요**. 반올림을 하고 싶으면 `roundToInt()`를 써요.

```kotlin
import kotlin.math.roundToInt   // 파일 맨 위, fun main() 보다 위에 써요.

fun main() {
    println(3.7.toInt())        // 3   버리기
    println(3.7.roundToInt())   // 4   반올림
    println(3.5.roundToInt())   // 4
    println(3.2.roundToInt())   // 3
}
```

| 쓰는 법 | 3.7 | 3.2 | 하는 일 |
| --- | --- | --- | --- |
| `.toInt()` | 3 | 3 | 소수점 아래를 버려요. |
| `.roundToInt()` | 4 | 3 | 반올림해요. |

### `import`는 뭐예요?

`roundToInt()`는 코틀린에 들어 있지만 **수학 도구 상자(`kotlin.math`)** 안에 있어서, 쓰기 전에 "이 도구를 꺼내 쓸게요"라고 알려 줘야 해요. 그게 `import`예요.
`import`는 **파일 맨 위**에 써요. 빼먹으면 `unresolved reference 'roundToInt'.` 에러가 나요.

## 7. 아주 큰 수는 `toLong()`

04장에서 `Int`는 약 21억까지만 담을 수 있다고 했죠? 그보다 큰 수를 문자열에서 바꿀 때는 `toLong()`을 써요.

```kotlin
println("3000000000".toLong())   // 3000000000
```

`"3000000000".toInt()`는 `Int`에 다 안 들어가서 `NumberFormatException` 에러가 나요.

## 8. 바꾸기 전과 후 비교 실험

```kotlin
println("20" + 1)           // 201   문자열 + 숫자 → 이어 붙임
println("20".toInt() + 1)   // 21    숫자 + 숫자 → 더하기
```

반대로 `1 + "20"`처럼 **숫자를 앞에** 쓰면 컴파일 에러가 나요.

```
error: none of the following candidates is applicable:
```

해석: "숫자 `1`에 문자열을 더하는 방법은 없어요." → 계산하려면 `1 + "20".toInt()`, 이어 붙이려면 `1.toString() + "20"`처럼 써요.

## 꼭 기억할 것

1. 문자열 → 정수 `toInt()`, 문자열 → 실수 `toDouble()`, 아무거나 → 문자열 `toString()`
2. 숫자를 입력받을 때는 `readln().toInt()`, 띄어쓰기가 걱정되면 `readln().trim().toInt()`
3. `Double`을 `toInt()`하면 소수점 아래가 버려져요. 반올림은 `roundToInt()` (`import` 필요)

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val n = readln()` 후 `n + 1` | 문자열이라 이어 붙어요. → `readln().toInt()` |
| `readln().toint()` | 대소문자가 틀렸어요. → `toInt()` |
| `readln().toInt` | 괄호를 빼먹었어요. → `toInt()` |
| 실수를 입력받는데 `toInt()` | `3.5` 같은 입력은 에러가 나요. → `toDouble()` |
| `readln().toInt().trim()` | 순서가 거꾸로예요. 띄어쓰기를 먼저 지워야 해요. → `readln().trim().toInt()` |
| `import` 없이 `roundToInt()` | `unresolved reference 'roundToInt'.` → 파일 맨 위에 `import kotlin.math.roundToInt` |
| `toInt()` 가 반올림해 줄 거라 생각 | `3.9.toInt()`는 `3`이에요. 반올림은 `roundToInt()` |

## 연습 문제 정답

### 연습 1. 두 수를 입력받아 합 출력하기

```kotlin
print("첫 번째 숫자: ")
val a = readln().toInt()
print("두 번째 숫자: ")
val b = readln().toInt()
println("$a + $b = ${a + b}")
```

### 연습 2. 태어난 해를 입력받아 나이 계산하기

```kotlin
print("태어난 해를 입력하세요: ")
val birthYear = readln().toInt()
val age = 2026 - birthYear
println("2026년에 ${age}살이에요.")
```

### 연습 3. 키(cm)를 실수로 입력받아 m로 바꾸기

```kotlin
print("키(cm): ")
val heightCm = readln().toDouble()
println("${heightCm / 100}m 예요.")
```

### 연습 4. 두 과목 점수의 평균 (소수점까지)

```kotlin
print("국어 점수: ")
val korean = readln().toInt()
print("수학 점수: ")
val math = readln().toInt()
val average = (korean + math).toDouble() / 2
println("평균: $average")
```

### 연습 5. (실험) 숫자 대신 "abc" 입력하기

`abc`를 입력하면 프로그램이 멈추고 이런 에러가 나와요.

```
Exception in thread "main" java.lang.NumberFormatException: For input string: "abc"
```

해석: "`abc`라는 입력은 숫자 모양(Number Format)이 아니에요." `toInt()`는 숫자로 바꿀 수 없는 글자를 받으면 이렇게 멈춰요. 25장에서 배우는 `toIntOrNull()`을 쓰면 멈추지 않게 만들 수 있어요.

### 연습 6. 버리기와 반올림 비교하기

```kotlin
import kotlin.math.roundToInt

fun main() {
    val height = 172.6
    println(height.toInt())        // 172
    println(height.roundToInt())   // 173
}
```

### 연습 7. 띄어쓰기가 섞여도 괜찮은 주문 프로그램

```kotlin
print("사과 몇 개 살래요? ")
val apples = readln().trim().toInt()
println("${apples * 1200}원이에요.")
```

`  15 `를 입력하면 `18000원이에요.`가 나와요. `trim()`을 빼고 같은 값을 넣으면 `NumberFormatException` 에러가 나요.

### 연습 8. 섭씨를 화씨로 바꾸기

```kotlin
print("섭씨 온도: ")
val celsius = readln().toDouble()
val fahrenheit = celsius * 9 / 5 + 32
println("화씨 ${fahrenheit}도예요.")
```

`36.5`를 입력하면 `화씨 97.7도예요.`가 나와요.
`celsius`가 `Double`이라서 `* 9 / 5`도 소수점까지 계산돼요. (05장에서 본 정수 나누기 문제가 생기지 않아요.)
