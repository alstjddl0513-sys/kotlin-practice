# Chapter 11. `else if`와 `if` 식

## 이번 장에서 배울 것

- 조건이 세 개 이상일 때 쓰는 `else if`
- `if`의 결과를 변수에 바로 넣는 **`if` 식**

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

## 꼭 기억할 것

1. 여러 갈래는 `if` → `else if` → `else` 순서로
2. 위에서부터 검사하다가 **처음 참인 곳 하나만** 실행
3. `val 변수 = if (조건) 값1 else 값2` 로 결과를 바로 저장할 수 있어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `elseif (...)` | `else`와 `if` 사이에 띄어쓰기가 있어야 해요. |
| `else (score < 70) {` | `else`에는 조건을 안 써요. 조건이 필요하면 `else if` |
| 작은 범위를 먼저 검사 | `>= 70`을 먼저 쓰면 90점도 C가 돼요. 큰 값부터! |
| `val x = if (a > b) a` | 값으로 쓸 때는 `else`가 필요해요. |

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
