# Chapter 21. 배열 (`Array`)

## 이번 장에서 배울 것

- 값 여러 개를 한 번에 담는 **배열**
- 번호(인덱스)로 값을 꺼내고 바꾸기
- 반복문으로 배열의 값을 하나씩 다루기

## 배열이 왜 필요할까?

학생 5명의 점수를 저장하려면 변수가 5개 필요해요.

```kotlin
val score1 = 90
val score2 = 85
val score3 = 77
val score4 = 68
val score5 = 95
```

학생이 100명이면? 변수 100개를 만들 수는 없겠죠. **배열**을 쓰면 상자 하나에 여러 값을 줄 세워 담을 수 있어요.

```kotlin
val scores = arrayOf(90, 85, 77, 68, 95)
```

## 1. 배열 만들기

```kotlin
val scores = arrayOf(90, 85, 77, 68, 95)
val fruits = arrayOf("사과", "바나나", "포도")
```

| 조각 | 뜻 |
| --- | --- |
| `arrayOf(...)` | 괄호 안의 값들로 배열을 만들어요. 값은 쉼표로 구분해요. |
| `scores` | 배열 전체를 담은 변수예요. |

배열은 **칸이 나란히 붙어 있는 사물함**이라고 생각하세요. 칸마다 번호가 있어요.

```
번호(인덱스):   0     1     2     3     4
값:          [ 90 ][ 85 ][ 77 ][ 68 ][ 95 ]
```

## 2. 값 꺼내기와 바꾸기

```kotlin
val scores = arrayOf(90, 85, 77, 68, 95)

println(scores[0])     // 90   ← 첫 번째 칸
println(scores[2])     // 77   ← 세 번째 칸
println(scores.size)   // 5    ← 칸의 개수

scores[1] = 100        // 두 번째 칸의 값을 100으로 바꿔요
println(scores[1])     // 100
```

| 쓰는 법 | 뜻 |
| --- | --- |
| `배열[번호]` | 그 번호 칸의 값을 꺼내요. **번호는 0부터** 시작해요. (06장의 문자열과 같아요) |
| `배열[번호] = 값` | 그 칸의 값을 바꿔요. |
| `배열.size` | 칸의 개수를 알려 줘요. 마지막 번호는 `size - 1`이에요. |

> 💡 `val scores`인데 값을 바꿀 수 있는 게 이상하죠?
> `val`은 "**다른 배열로 바꿔치기**할 수 없다"는 뜻이에요. 배열 **안의 칸**은 바꿀 수 있어요.
> 사물함 자체는 그대로고, 사물함 안의 물건만 바꾸는 거예요.

## 3. 배열 출력하기

```kotlin
val scores = arrayOf(90, 85, 77)
println(scores)                    // [Ljava.lang.Integer;@1b6d3586  ← 이상한 글자!
println(scores.contentToString())  // [90, 85, 77]
println(scores.joinToString())     // 90, 85, 77
```

배열을 그냥 `println`하면 내용이 아니라 이상한 글자(배열이 저장된 위치 정보)가 나와요.
내용을 보려면 `contentToString()`이나 `joinToString()`을 써요.

## 4. 반복문으로 배열 다루기 ⭐

### 값만 하나씩 꺼내기

```kotlin
val fruits = arrayOf("사과", "바나나", "포도")
for (fruit in fruits) {
    println(fruit)
}
```

13장에서 `for (i in 1..5)`로 범위의 숫자를 하나씩 꺼냈죠? 배열도 똑같이 **칸의 값을 하나씩** 꺼내 줘요.

### 번호와 함께 꺼내기

```kotlin
for (i in fruits.indices) {
    println("${i}번: ${fruits[i]}")
}
```

실행 결과:

```
0번: 사과
1번: 바나나
2번: 포도
```

`fruits.indices`는 배열의 번호 범위(`0..2`)예요.

### 배열의 합계와 평균

```kotlin
val scores = arrayOf(90, 85, 77, 68, 95)
var sum = 0
for (score in scores) {
    sum += score
}
println("합계: $sum")                          // 합계: 415
println("평균: ${sum.toDouble() / scores.size}") // 평균: 83.0
```

학생이 5명이든 100명이든 **코드는 그대로**예요. 이게 배열의 힘이에요!

## 5. 빈칸으로 배열 만들기

값을 나중에 채울 때는 크기만 정해서 만들어요.

```kotlin
val numbers = IntArray(3)       // [0, 0, 0]  정수 3칸, 처음엔 모두 0
numbers[0] = 10
numbers[1] = 20
numbers[2] = 30
println(numbers.contentToString())   // [10, 20, 30]
```

> ⚠️ 배열은 **처음 만들 때 크기가 정해지면 바꿀 수 없어요.** 칸을 늘리거나 줄이려면 23장의 `MutableList`를 써요.

## 꼭 기억할 것

1. `arrayOf(값, 값, ...)`로 만들고, `배열[번호]`로 꺼내요. 번호는 0부터!
2. 칸의 개수는 `size`, 마지막 번호는 `size - 1`
3. `for (값 in 배열)` 또는 `for (i in 배열.indices)`로 하나씩 다뤄요.
4. 출력할 때는 `contentToString()`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `scores[5]` (5칸짜리 배열) | 번호는 0~4까지예요. 실행하면 `ArrayIndexOutOfBoundsException` 에러가 나요. |
| `println(scores)` | 이상한 글자가 나와요. → `scores.contentToString()` |
| `scores.size()` | `size`는 괄호를 붙이지 않아요. |
| `for (i in 0..scores.size)` | 마지막 번호를 넘어가요. → `scores.indices` 또는 `0 until scores.size` |

## 연습 문제 정답

### 연습 1. 요일 배열에서 꺼내기

```kotlin
val days = arrayOf("월", "화", "수", "목", "금", "토", "일")
println(days[0])               // 월
println(days[days.size - 1])   // 일
println(days.size)             // 7
```

### 연습 2. 점수 배열의 합계와 평균

```kotlin
val scores = arrayOf(80, 92, 75, 64, 88)
var sum = 0
for (score in scores) {
    sum += score
}
println("합계: $sum")                            // 합계: 399
println("평균: ${sum.toDouble() / scores.size}")  // 평균: 79.8
```

### 연습 3. 가장 큰 값 찾기

```kotlin
val numbers = arrayOf(34, 7, 92, 15, 61)
var max = numbers[0]          // 일단 첫 번째 값을 가장 크다고 가정
for (n in numbers) {
    if (n > max) {
        max = n               // 더 큰 값을 만나면 바꿔요
    }
}
println("가장 큰 값: $max")   // 가장 큰 값: 92
```

### 연습 4. 번호와 함께 출력하고 값 바꾸기

```kotlin
val menu = arrayOf("김밥", "라면", "떡볶이")
menu[1] = "우동"
for (i in menu.indices) {
    println("${i + 1}. ${menu[i]}")
}
```

실행 결과:

```
1. 김밥
2. 우동
3. 떡볶이
```

### 연습 5. 입력받아 배열 채우기

```kotlin
val numbers = IntArray(3)
for (i in numbers.indices) {
    print("${i + 1}번째 숫자: ")
    numbers[i] = readln().toInt()
}
println("입력한 숫자: ${numbers.contentToString()}")
```
