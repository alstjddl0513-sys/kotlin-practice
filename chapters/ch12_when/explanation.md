# Chapter 12. `when`

## 이번 장에서 배울 것

- 값에 따라 여러 갈래로 나누는 `when`
- 여러 값 묶기(`,`), 범위로 검사하기(`in`)
- 값으로 쓰는 `when` 식
- 문자열로 갈래 나누기, 범위 밖 검사하기(`!in`)

## `when`이란?

`else if`가 줄줄이 이어지면 읽기 어려워요. 하나의 값을 여러 경우와 비교할 때는 `when`이 훨씬 깔끔해요.

```kotlin
val day = 3

when (day) {
    1 -> println("월요일")
    2 -> println("화요일")
    3 -> println("수요일")
    else -> println("그 외")
}
```

실행 결과:

```
수요일
```

## 한 줄씩 해석하기

| 조각 | 뜻 |
| --- | --- |
| `when (day)` | "`day`의 값이 무엇인지에 따라"라는 뜻이에요. |
| `1 -> println("월요일")` | `day`가 `1`이면 화살표(`->`) 오른쪽을 실행해요. 화살표는 `-`와 `>`를 붙여 써요. |
| `else ->` | 위의 어떤 경우에도 해당하지 않을 때 실행해요. |

`if`처럼 **위에서부터 검사해서 처음 맞는 하나만** 실행해요.

같은 코드를 `else if`로 쓰면 이래요. `when`이 훨씬 짧죠?

```kotlin
if (day == 1) {
    println("월요일")
} else if (day == 2) {
    println("화요일")
} else if (day == 3) {
    println("수요일")
} else {
    println("그 외")
}
```

## 여러 값을 한 번에: 쉼표 `,`

```kotlin
when (day) {
    1, 2, 3, 4, 5 -> println("평일")
    6, 7 -> println("주말")
    else -> println("잘못된 요일")
}
```

`1, 2, 3, 4, 5`는 "1 또는 2 또는 3 또는 4 또는 5"라는 뜻이에요.

## 범위로 검사하기: `in`

```kotlin
val score = 85

when (score) {
    in 90..100 -> println("A")
    in 80..89 -> println("B")
    in 70..79 -> println("C")
    else -> println("F")
}
```

| 조각 | 뜻 |
| --- | --- |
| `90..100` | 90부터 100까지(100 포함)의 **범위**예요. 점 두 개를 써요. |
| `in 90..100` | "90~100 범위 **안에** 있으면"이라는 뜻이에요. |

> 범위(`..`)는 13장 반복문에서 자세히 배워요.

## 여러 줄 실행하기

화살표 오른쪽에 중괄호를 쓰면 여러 줄을 실행할 수 있어요.

```kotlin
when (score) {
    in 90..100 -> {
        println("A")
        println("아주 잘했어요!")
    }
    else -> println("다음에 더 잘해 봐요")
}
```

## `when` 식: 결과를 값으로 쓰기

`if`처럼 `when`도 값을 만들어 낼 수 있어요.

```kotlin
val month = 4
val season = when (month) {
    12, 1, 2 -> "겨울"
    3, 4, 5 -> "봄"
    6, 7, 8 -> "여름"
    9, 10, 11 -> "가을"
    else -> "알 수 없음"
}
println(season)   // 봄
```

> ⚠️ 값으로 쓸 때는 `else`가 꼭 있어야 해요.

## 괄호 없는 `when`: 조건을 직접 쓰기

`when` 뒤에 괄호를 쓰지 않으면, 각 줄에 **조건**을 직접 쓸 수 있어요. `else if`를 대신할 수 있어요.

```kotlin
val temperature = 28

when {
    temperature >= 30 -> println("너무 더워요")
    temperature >= 20 -> println("따뜻해요")
    temperature >= 10 -> println("선선해요")
    else -> println("추워요")
}
```

## 문자열로 갈래 나누기

`when`은 숫자뿐 아니라 **문자열**도 비교할 수 있어요. 메뉴나 명령어를 처리할 때 아주 편해요.

```kotlin
val command = "stop"

when (command) {
    "start" -> println("게임을 시작합니다.")
    "stop" -> println("게임을 멈춥니다.")
    "help" -> println("start, stop, help 중에 입력하세요.")
    else -> println("모르는 명령이에요.")
}
// 게임을 멈춥니다.
```

> 문자열 비교는 대소문자를 구별해요. `"Stop"`은 `"stop"`과 달라서 `else`로 가요.
> 입력을 받을 때 `readln().lowercase()`처럼 소문자로 바꿔 두면 편해요. (06장)

## 범위 밖 검사하기: `!in`

`!in`은 "범위 **안에 없으면**"이에요. 잘못된 값을 먼저 걸러 낼 때 좋아요.

```kotlin
val hour = 14

val greeting = when (hour) {
    !in 0..23 -> "잘못된 시간"
    in 5..11 -> "좋은 아침이에요"
    in 12..17 -> "좋은 오후예요"
    in 18..23 -> "좋은 저녁이에요"
    else -> "늦은 밤이에요"
}
println(greeting)   // 좋은 오후예요
```

해석: 0~23이 아닌 시간은 첫 줄에서 걸러져요. 남은 경우 중 5~23이 아닌 0~4시는 `else`로 가요.

## `if`와 `when`, 언제 뭘 쓸까?

| 상황 | 추천 |
| --- | --- |
| 갈래가 두 개 (참/거짓) | `if - else` |
| 한 값을 여러 경우와 비교 | `when (값)` |
| 조건이 여러 개 | `when { }` 또는 `else if` |

## 꼭 기억할 것

1. `when (값) { 경우 -> 실행할 코드 }`
2. 여러 값은 쉼표 `,`, 범위는 `in 시작..끝`, 범위 밖은 `!in`
3. 값으로 쓸 때는 `else`가 꼭 필요해요.
4. 문자열도 `when`으로 나눌 수 있어요. 대소문자는 구별해요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `1 => println(...)` | 화살표는 `->`예요. (`=>`가 아니에요) |
| `1: println(...)` | 다른 언어 문법이에요. 코틀린은 `->` |
| `in 90...100` | 점은 두 개예요. → `90..100` |
| 값으로 쓰면서 `else` 생략 | `val x = when (...) { ... }`에는 `else`가 필요해요. |
| `when (command) { start -> ... }` | 문자열은 따옴표가 필요해요. → `"start" ->` |
| `in 1..10` 다음 줄에 `in 5..8` | 5~8은 이미 첫 줄에서 걸려서 두 번째 줄은 실행되지 않아요. 좁은 범위를 먼저 |

## 연습 문제 정답

### 연습 1. 숫자를 요일 이름으로

```kotlin
print("요일 번호(1~7): ")
val day = readln().toInt()

when (day) {
    1 -> println("월요일")
    2 -> println("화요일")
    3 -> println("수요일")
    4 -> println("목요일")
    5 -> println("금요일")
    6 -> println("토요일")
    7 -> println("일요일")
    else -> println("1~7 사이의 숫자를 입력하세요.")
}
```

### 연습 2. `when` 식으로 계절 구하기

```kotlin
print("월(1~12): ")
val month = readln().toInt()
val season = when (month) {
    12, 1, 2 -> "겨울"
    in 3..5 -> "봄"
    in 6..8 -> "여름"
    in 9..11 -> "가을"
    else -> "잘못된 월"
}
println(season)
```

### 연습 3. 메뉴 고르기

```kotlin
println("1. 짜장면  2. 짬뽕  3. 탕수육")
print("번호를 고르세요: ")
val choice = readln().toInt()

val price = when (choice) {
    1 -> 7000
    2 -> 8000
    3 -> 18000
    else -> 0
}

if (price == 0) {
    println("없는 메뉴예요.")
} else {
    println("가격은 ${price}원입니다.")
}
```

### 연습 4. 괄호 없는 `when`으로 BMI 판정

```kotlin
val bmi = 23.5

when {
    bmi < 18.5 -> println("저체중")
    bmi < 23.0 -> println("정상")
    bmi < 25.0 -> println("과체중")
    else -> println("비만")
}
// 과체중
```

### 연습 5. 가위바위보

```kotlin
print("가위, 바위, 보 중 하나: ")
val me = readln()
val computer = "바위"

val result = when (me) {
    "보" -> "이겼어요!"
    "바위" -> "비겼어요."
    "가위" -> "졌어요..."
    else -> "가위, 바위, 보 중에 입력하세요."
}
println("컴퓨터: $computer")
println(result)
```

### 연습 6. 기호로 계산하기

```kotlin
val a = 12
val b = 4
print("기호(+, -, *, /): ")
val op = readln()

val answer = when (op) {
    "+" -> a + b
    "-" -> a - b
    "*" -> a * b
    "/" -> a / b
    else -> 0
}
println("$a $op $b = $answer")
```

`*`를 입력하면 `12 * 4 = 48`이 나와요. 20장 계산기 프로젝트가 바로 이 모양을 키운 거예요.

### 연습 7. 시간대 인사

```kotlin
print("지금 몇 시예요? (0~23): ")
val hour = readln().toInt()

val greeting = when (hour) {
    !in 0..23 -> "잘못된 시간이에요."
    in 5..11 -> "좋은 아침이에요"
    in 12..17 -> "좋은 오후예요"
    in 18..23 -> "좋은 저녁이에요"
    else -> "늦은 밤이에요. 얼른 자요!"
}
println(greeting)
```

`3`을 넣으면 `else`로, `25`를 넣으면 첫 줄로 가요.
