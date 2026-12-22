# Chapter 12. `when`

## 이번 장에서 배울 것

- 값에 따라 여러 갈래로 나누는 `when`
- 여러 값 묶기(`,`), 범위로 검사하기(`in`)
- 값으로 쓰는 `when` 식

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

## `if`와 `when`, 언제 뭘 쓸까?

| 상황 | 추천 |
| --- | --- |
| 갈래가 두 개 (참/거짓) | `if - else` |
| 한 값을 여러 경우와 비교 | `when (값)` |
| 조건이 여러 개 | `when { }` 또는 `else if` |

## 꼭 기억할 것

1. `when (값) { 경우 -> 실행할 코드 }`
2. 여러 값은 쉼표 `,`, 범위는 `in 시작..끝`
3. 값으로 쓸 때는 `else`가 꼭 필요해요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `1 => println(...)` | 화살표는 `->`예요. (`=>`가 아니에요) |
| `1: println(...)` | 다른 언어 문법이에요. 코틀린은 `->` |
| `in 90...100` | 점은 두 개예요. → `90..100` |
| 값으로 쓰면서 `else` 생략 | `val x = when (...) { ... }`에는 `else`가 필요해요. |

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
