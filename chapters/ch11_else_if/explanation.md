# Chapter 11. `else if`와 `if` 식

## 이번 장에서 배울 것

- 조건이 세 개 이상일 때 쓰는 `else if`
- `if`의 결과를 변수에 바로 넣는 **`if` 식**
- `else if` 조건을 짧게 쓸 수 있는 이유
- 문자열 템플릿 안과 계산식 안에서 `if` 식 쓰기

## 1. `else if`

10장의 `if - else`는 길이 **두 갈래**뿐이었어요. 점수로 학점을 매기려면 A, B, C, F처럼 **여러 갈래**가 필요해요.

```kotlin
val score = 85

if (score >= 90) {
    println("A")
} else if (score >= 80) {
    println("B")
} else if (score >= 70) {
    println("C")
} else {
    println("F")
}
```

실행 결과:

```
B
```

### 해석: 위에서부터 차례대로 검사해요

1. `score >= 90`? → 85는 90보다 작으니 `false` → 다음으로
2. `score >= 80`? → `true`! → `"B"` 출력
3. **조건 하나가 참이 되면 나머지는 검사하지 않고 끝나요.**

| 조각 | 뜻 |
| --- | --- |
| `else if (조건)` | "그게 아니고, 만약 ~라면"이에요. 앞의 조건이 모두 거짓일 때만 검사해요. |
| `else` | "위의 조건이 **모두** 거짓이면"이에요. 맨 마지막에 하나만 쓸 수 있고, 생략해도 돼요. |

### ⚠️ 순서가 중요해요

```kotlin
// 👎 잘못된 순서
if (score >= 70) {
    println("C")        // 95점도 여기서 걸려 버려요!
} else if (score >= 90) {
    println("A")        // 절대 실행되지 않아요.
}
```

범위로 나눌 때는 **큰 값(좁은 조건)부터** 검사하세요.

### `else if` 조건은 짧게 써도 돼요

B는 "80 이상 **그리고** 90 미만"인데, 왜 `score >= 80 && score < 90`이라고 안 썼을까요?

```kotlin
if (score >= 90) {
    println("A")
} else if (score >= 80) {   // 여기까지 왔다는 건 이미 score < 90 이라는 뜻!
    println("B")
}
```

`else if`는 **앞의 조건이 모두 거짓일 때만** 검사해요. 두 번째 줄까지 왔다면 `score >= 90`이 거짓이었다는 뜻이니, `score < 90`은 따로 쓸 필요가 없어요.
(써도 틀린 건 아니지만, 길어지고 실수할 곳이 늘어나요.)

## 2. `if` 식 — `if`의 결과를 값으로 쓰기

코틀린에서 `if`는 **값을 만들어 낼 수 있어요.** 이걸 **식(expression)** 이라고 해요.

```kotlin
val age = 20
val type = if (age >= 19) "성인" else "미성년자"
println(type)   // 성인
```

### 해석

`if (age >= 19) "성인" else "미성년자"` 전체가 하나의 값이 돼요.

- 조건이 참이면 → `"성인"`
- 조건이 거짓이면 → `"미성년자"`

그 값을 `type`에 넣어요. 같은 일을 10장 방식으로 쓰면 이렇게 길어져요.

```kotlin
val type: String
if (age >= 19) {
    type = "성인"
} else {
    type = "미성년자"
}
```

### 두 수 중 큰 수

```kotlin
val a = 7
val b = 12
val max = if (a > b) a else b
println("큰 수: $max")   // 큰 수: 12
```

### 중괄호를 쓰면 **마지막 줄**이 결과가 돼요

```kotlin
val score = 85
val grade = if (score >= 90) {
    println("우수!")
    "A"              // ← 마지막 줄이 결과값
} else if (score >= 80) {
    "B"
} else {
    "C"
}
println(grade)   // B
```

> ⚠️ `if`를 **값으로** 쓸 때는 `else`가 꼭 있어야 해요.
> 모든 조건이 거짓이면 어떤 값을 넣어야 할지 모르니까요.

`else`를 빼먹으면 이런 에러가 나요.

```kotlin
val result = if (a > 1) "큼"   // ❌
```

```
error: 'if' must have both main and 'else' branches when used as an expression.
```

해석: "`if`를 식(값)으로 쓸 때는 본문과 `else` 두 갈래가 모두 있어야 해요."

## 3. `if` 식은 어디든 들어가요

`if` 식은 **값**이니까, 값이 들어갈 수 있는 자리라면 어디든 쓸 수 있어요.

### 문자열 템플릿 안에서

```kotlin
val number = 7
println("${number}은(는) ${if (number % 2 == 0) "짝수" else "홀수"}입니다.")
// 7은(는) 홀수입니다.
```

### 계산식 안에서

```kotlin
val price = 20000
val isMember = true
val pay = if (isMember) price * 90 / 100 else price
println("결제 금액: ${pay}원")   // 결제 금액: 18000원
```

회원이면 10% 할인한 금액, 아니면 원래 금액이 `pay`에 들어가요.

> 💡 한 줄이 너무 길어지면 읽기 어려워요. 템플릿 안의 `if`가 복잡해지면 먼저 변수에 담고 나서 출력하세요.

## 꼭 기억할 것

1. 여러 갈래는 `if` → `else if` → `else` 순서로
2. 위에서부터 검사하다가 **처음 참인 곳 하나만** 실행
3. `val 변수 = if (조건) 값1 else 값2` 로 결과를 바로 저장할 수 있어요.
4. `else if`까지 왔다면 앞의 조건은 이미 거짓이에요. 조건을 반복해서 쓸 필요가 없어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `elseif (...)` | `else`와 `if` 사이에 띄어쓰기가 있어야 해요. |
| `else (score < 70) {` | `else`에는 조건을 안 써요. 조건이 필요하면 `else if` |
| 작은 범위를 먼저 검사 | `>= 70`을 먼저 쓰면 90점도 C가 돼요. 큰 값부터! |
| `val x = if (a > b) a` | 값으로 쓸 때는 `else`가 필요해요. |
| `if (score >= 90)` 다음에 `if (score >= 80)` (`else` 없이) | 95점이면 A와 B가 둘 다 출력돼요. 이어지는 갈래는 `else if` |

## 연습 문제 정답

### 연습 1. 양수, 음수, 0 구분하기

```kotlin
print("숫자: ")
val number = readln().toInt()

if (number > 0) {
    println("양수")
} else if (number < 0) {
    println("음수")
} else {
    println("0")
}
```

### 연습 2. 놀이공원 입장료

```kotlin
print("나이: ")
val age = readln().toInt()

if (age < 8) {
    println("무료")
} else if (age < 20) {
    println("10000원")
} else if (age < 65) {
    println("20000원")
} else {
    println("무료")
}
```

### 연습 3. 월을 입력받아 계절 출력하기

```kotlin
print("월(1~12): ")
val month = readln().toInt()

if (month == 12 || month == 1 || month == 2) {
    println("겨울")
} else if (month >= 3 && month <= 5) {
    println("봄")
} else if (month >= 6 && month <= 8) {
    println("여름")
} else if (month >= 9 && month <= 11) {
    println("가을")
} else {
    println("잘못된 월이에요.")
}
```

### 연습 4. `if` 식으로 짝수/홀수 저장하기

```kotlin
print("숫자: ")
val number = readln().toInt()
val result = if (number % 2 == 0) "짝수" else "홀수"
println("${number}은(는) ${result}입니다.")
```

### 연습 5. `if` 식으로 두 수 중 작은 수 구하기

```kotlin
val a = 15
val b = 9
val min = if (a < b) a else b
println("작은 수: $min")   // 작은 수: 9
```

### 연습 6. 택배비 계산하기

```kotlin
print("무게(kg): ")
val weight = readln().toInt()

if (weight <= 0) {
    println("무게를 다시 입력하세요.")
} else if (weight <= 2) {
    println("택배비: 3000원")
} else if (weight <= 5) {
    println("택배비: 5000원")
} else if (weight <= 20) {
    println("택배비: 8000원")
} else {
    println("20kg 넘는 물건은 보낼 수 없어요.")
}
```

`weight <= 0`을 맨 위에 둔 덕분에, 아래 조건들은 "0보다 큰 무게"만 생각하면 돼요.

### 연습 7. 회원 할인 금액

```kotlin
val price = 35000
val isMember = false
val pay = if (isMember) price * 90 / 100 else price
println("결제 금액: ${pay}원")   // 결제 금액: 35000원
```

`isMember`를 `true`로 바꾸면 `결제 금액: 31500원`이 나와요.

### 연습 8. 세 수 중 가장 큰 수

```kotlin
val a = 12
val b = 31
val c = 25

val max = if (a >= b && a >= c) {
    a
} else if (b >= c) {
    b
} else {
    c
}
println("가장 큰 수: $max")   // 가장 큰 수: 31
```

해석: 첫 조건이 거짓이면 `a`는 가장 크지 않아요. 그러면 남은 `b`와 `c`만 비교하면 돼요.
