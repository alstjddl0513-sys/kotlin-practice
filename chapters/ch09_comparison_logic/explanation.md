# Chapter 09. 비교 연산자와 논리 연산자

## 이번 장에서 배울 것

- 두 값을 비교하는 연산자 (`==`, `>`, `<` ...)
- 여러 조건을 묶는 연산자 (`&&`, `||`, `!`)
- 결과는 항상 `true` 또는 `false` (`Boolean`)
- `&&`와 `||`를 섞을 때의 계산 순서
- 대소문자를 무시하고 문자열 비교하기
- 앞 조건만 보고 끝내는 **짧은 계산**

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

## 5. `&&` 와 `||` 를 섞으면? `&&` 가 먼저예요

곱하기가 더하기보다 먼저인 것처럼, **`&&`가 `||`보다 먼저** 계산돼요.

"학생이거나 어린이**이면서**, 쿠폰도 있어야 할인"을 만들고 싶다고 해 볼게요.

```kotlin
val isStudent = true
val isChild = false
val hasCoupon = false

println(isStudent || isChild && hasCoupon)     // true   ← 의도와 달라요!
println((isStudent || isChild) && hasCoupon)   // false  ← 맞아요
```

첫 줄은 `isChild && hasCoupon`을 **먼저** 계산해서 `isStudent || (isChild && hasCoupon)`이 돼요.
그래서 쿠폰이 없어도 학생이면 `true`가 나와요.

> 💡 `&&`와 `||`를 섞을 때는 **항상 괄호**를 쳐서 뜻을 분명히 하세요. 괄호는 많아도 손해가 없어요.

### 순서 정리

| 순서 | 연산자 |
| --- | --- |
| 1 | `!` |
| 2 | `*` `/` `%` |
| 3 | `+` `-` |
| 4 | `<` `>` `<=` `>=` |
| 5 | `==` `!=` |
| 6 | `&&` |
| 7 | `\|\|` |

그래서 `number % 2 == 0`은 `%`를 먼저 하고 `==`로 비교해요. 계산이 먼저, 비교가 그다음, 묶기가 마지막이라고 기억하면 돼요.

## 6. 대소문자를 무시하고 비교하기

`==`는 대소문자를 **구별**해요.

```kotlin
println("Kotlin" == "kotlin")                          // false
println("Kotlin".equals("kotlin", ignoreCase = true))  // true
```

`equals(비교할 문자열, ignoreCase = true)`는 "대소문자를 무시(ignore case)하고 같은지 봐 줘"라는 뜻이에요.
사용자가 `YES`, `Yes`, `yes` 중 무엇을 입력해도 받아 주고 싶을 때 써요.

## 7. 짧은 계산: 답이 정해지면 뒤는 안 봐요

- `&&`는 **왼쪽이 `false`면** 오른쪽을 보지 않고 바로 `false`예요. (하나라도 거짓이면 어차피 거짓이니까요.)
- `||`는 **왼쪽이 `true`면** 오른쪽을 보지 않고 바로 `true`예요.

이 성질 덕분에 위험한 계산을 막을 수 있어요.

```kotlin
val n = 0
println(n != 0 && 10 / n > 1)   // false  (에러가 안 나요!)
```

`10 / 0`은 원래 에러인데, 왼쪽 `n != 0`이 `false`라서 오른쪽은 **아예 계산하지 않아요**.
순서를 바꿔 `10 / n > 1 && n != 0`으로 쓰면 에러가 나요. **안전 검사를 왼쪽에** 두세요.

## 꼭 기억할 것

1. 같은지 비교는 `==` (등호 두 개), 넣을 때는 `=` (등호 한 개)
2. 비교 결과는 `true` 또는 `false`
3. `&&`는 둘 다, `||`는 하나라도, `!`는 반대로
4. `&&`가 `||`보다 먼저예요. 섞을 때는 괄호를 치세요.
5. `&&`, `||`는 왼쪽만 보고 답이 나오면 오른쪽을 계산하지 않아요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `println(age = 20)` | 비교는 `==`예요. |
| `80 <= score < 90` | 두 조건으로 나눠야 해요. → `score >= 80 && score < 90` |
| `age => 19` | 순서가 반대예요. → `>=` |
| `age >= 19 & hasTicket` | `&`가 아니라 `&&` (두 개)예요. |
| `a \|\| b && c` 를 왼쪽부터 계산할 거라 생각 | `&&`가 먼저예요. → `(a \|\| b) && c` |
| `answer == "yes"` 로 `YES` 까지 받으려 함 | 대소문자가 달라서 `false`예요. → `equals("yes", ignoreCase = true)` |
| `10 / n > 1 && n != 0` | `n`이 0이면 왼쪽에서 먼저 에러가 나요. 안전 검사를 왼쪽에 두세요. |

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

### 연습 6. 윤년 판별하기

```kotlin
val year = 2024
val isLeapYear = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0
println("${year}년은 윤년인가요? $isLeapYear")   // true
```

| 연도 | 4의 배수 | 100의 배수 | 400의 배수 | 결과 |
| --- | --- | --- | --- | --- |
| 2024 | O | X | X | `true` |
| 1900 | O | O | X | `false` |
| 2000 | O | O | O | `true` |
| 2026 | X | X | X | `false` |

괄호가 없어도 `&&`가 먼저라 결과는 같지만, 괄호를 치면 읽는 사람이 바로 이해할 수 있어요.

### 연습 7. 대소문자 상관없이 "yes" 확인하기

```kotlin
print("계속할까요? (yes/no): ")
val answer = readln()
println(answer == "yes")                          // YES 를 넣으면 false
println(answer.equals("yes", ignoreCase = true))  // YES 를 넣어도 true
```

### 연습 8. 0으로 나누지 않게 검사하기

```kotlin
val total = 100
val people = 0
val canShare = people != 0 && total / people >= 10
println("한 사람당 10 이상 나눌 수 있나요? $canShare")   // false
```

해석: `people != 0`이 `false`라서 `total / people`은 계산하지 않아요. 그래서 에러 없이 `false`가 나와요.
