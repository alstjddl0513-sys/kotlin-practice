# Chapter 09. 비교 연산자와 논리 연산자

## 이번 장에서 배울 것

- 두 값을 비교하는 연산자 (`==`, `>`, `<` ...)
- 여러 조건을 묶는 연산자 (`&&`, `||`, `!`)
- 결과는 항상 `true` 또는 `false` (`Boolean`)

> 이번 장은 다음 장의 `if`문을 위한 준비예요. `if`는 "조건이 참이면 ~해라"인데, 그 **조건**을 만드는 방법을 배워요.

## 1. 비교 연산자

| 연산자 | 뜻 | 예시 | 결과 |
| --- | --- | --- | --- |
| `==` | 같다 | `5 == 5` | `true` |
| `!=` | 다르다 | `5 != 3` | `true` |
| `>` | 크다 | `5 > 3` | `true` |
| `<` | 작다 | `5 < 3` | `false` |
| `>=` | 크거나 같다 (이상) | `5 >= 5` | `true` |
| `<=` | 작거나 같다 (이하) | `3 <= 2` | `false` |

```kotlin
val age = 20
println(age >= 19)   // true
println(age == 15)   // false
```

### ⚠️ `=` 와 `==` 는 완전히 달라요

| | 뜻 | 예시 |
| --- | --- | --- |
| `=` | 오른쪽 값을 왼쪽 상자에 **넣어라** | `val age = 20` |
| `==` | 두 값이 **같은지 물어보기** | `age == 20` → `true` |

### 문자열도 비교할 수 있어요

```kotlin
val password = "1234"
println(password == "1234")   // true
println(password == "0000")   // false
```

## 2. 비교 결과를 변수에 저장하기

비교 결과는 `Boolean`이라서 변수에 넣을 수 있어요.

```kotlin
val score = 85
val isPassed = score >= 60
println(isPassed)   // true
```

해석: `score >= 60`을 먼저 계산(85 ≥ 60 → `true`)하고, 그 결과 `true`를 `isPassed`에 넣어요.

> 💡 `Boolean` 변수 이름은 `isPassed`, `isAdult`, `hasTicket`처럼 `is`나 `has`로 시작하면 읽기 좋아요.

## 3. 논리 연산자

조건 여러 개를 하나로 묶을 때 써요.

| 연산자 | 이름 | 뜻 | 읽는 법 |
| --- | --- | --- | --- |
| `&&` | 그리고 (AND) | 둘 다 참이어야 참 | "~이고" |
| `\|\|` | 또는 (OR) | 하나만 참이어도 참 | "~이거나" |
| `!` | 부정 (NOT) | 참↔거짓 뒤집기 | "~가 아니다" |

> `||`는 Enter 키 위에 있는 `\`(또는 `₩`) 키를 Shift와 함께 두 번 눌러요.

### `&&` (그리고): 둘 다 만족해야 해요

```kotlin
val age = 25
val hasTicket = true
println(age >= 19 && hasTicket)   // true  (성인이고, 표도 있음)
```

| A | B | A && B |
| --- | --- | --- |
| true | true | **true** |
| true | false | false |
| false | true | false |
| false | false | false |

### `||` (또는): 하나만 만족해도 돼요

```kotlin
val isWeekend = false
val isHoliday = true
println(isWeekend || isHoliday)   // true  (주말은 아니지만 공휴일이라 쉬는 날)
```

| A | B | A \|\| B |
| --- | --- | --- |
| true | true | **true** |
| true | false | **true** |
| false | true | **true** |
| false | false | false |

### `!` (아니다): 뒤집어요

```kotlin
val isRaining = false
println(!isRaining)   // true  (비가 오지 않는다 → 참)
```

## 4. 범위 조건 만들기

"점수가 80 이상 90 미만"처럼 범위를 표현할 때는 `&&`를 써요.

```kotlin
val score = 85
println(score >= 80 && score < 90)   // true
```

수학처럼 `80 <= score < 90`이라고 쓰면 **에러**가 나요. 조건을 두 개로 나눠서 `&&`로 묶어야 해요.

## 꼭 기억할 것

1. 같은지 비교는 `==` (등호 두 개), 넣을 때는 `=` (등호 한 개)
2. 비교 결과는 `true` 또는 `false`
3. `&&`는 둘 다, `||`는 하나라도, `!`는 반대로

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `println(age = 20)` | 비교는 `==`예요. |
| `80 <= score < 90` | 두 조건으로 나눠야 해요. → `score >= 80 && score < 90` |
| `age => 19` | 순서가 반대예요. → `>=` |
| `age >= 19 & hasTicket` | `&`가 아니라 `&&` (두 개)예요. |

## 연습 문제 정답

### 연습 1. 비교 결과 출력하기

```kotlin
val a = 10
val b = 20
println(a == b)   // false
println(a != b)   // true
println(a < b)    // true
println(a >= 10)  // true
```

### 연습 2. 숫자를 입력받아 짝수인지 확인하기

```kotlin
print("숫자를 입력하세요: ")
val number = readln().toInt()
val isEven = number % 2 == 0
println("짝수인가요? $isEven")
```

해석: `number % 2`를 먼저 계산하고, 그 결과가 `0`과 같은지(`==`) 비교해요.

### 연습 3. 놀이기구 탑승 조건

```kotlin
val height = 135
val age = 9
val canRide = height >= 130 && age >= 8
println("탑승 가능: $canRide")   // true
```

### 연습 4. 할인 대상 확인하기

```kotlin
val age = 70
val isStudent = false
val hasDiscount = age >= 65 || isStudent
println("할인 대상: $hasDiscount")   // true
```

### 연습 5. 비밀번호가 틀렸는지 확인하기

```kotlin
val input = "0000"
val isWrong = input != "1234"
println("비밀번호 틀림: $isWrong")   // true
println("비밀번호 맞음: ${!isWrong}") // false
```
