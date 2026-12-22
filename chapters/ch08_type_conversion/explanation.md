# Chapter 08. 형 변환

## 이번 장에서 배울 것

- 문자열을 숫자로 바꾸기 `toInt()`, `toDouble()`
- 숫자를 문자열로 바꾸기 `toString()`
- 정수 ↔ 실수 바꾸기
- 입력받은 숫자로 계산하기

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

## 꼭 기억할 것

1. 문자열 → 정수 `toInt()`, 문자열 → 실수 `toDouble()`, 아무거나 → 문자열 `toString()`
2. 숫자를 입력받을 때는 `readln().toInt()`
3. `Double`을 `toInt()`하면 소수점 아래가 버려져요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `val n = readln()` 후 `n + 1` | 문자열이라 이어 붙어요. → `readln().toInt()` |
| `readln().toint()` | 대소문자가 틀렸어요. → `toInt()` |
| `readln().toInt` | 괄호를 빼먹었어요. → `toInt()` |
| 실수를 입력받는데 `toInt()` | `3.5` 같은 입력은 에러가 나요. → `toDouble()` |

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
