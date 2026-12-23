# Chapter 21. 배열 (`Array`)

## 이번 장에서 배울 것

- 값 여러 개를 한 번에 담는 **배열**
- 번호(인덱스)로 값을 꺼내고 바꾸기
- 반복문으로 배열의 값을 하나씩 다루기
- 배열 안에서 값 찾기(`in`, `indexOf`), 거꾸로 돌기
- 두 배열을 같은 번호로 짝지어 쓰기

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

## 6. 배열 안에서 값 찾기

```kotlin
val scores = arrayOf(90, 85, 77, 68, 95)
println(90 in scores)          // true    들어 있나?
println(scores.indexOf(77))    // 2       몇 번 칸에 있나?
println(scores.indexOf(100))   // -1      없으면 -1
```

`in`은 12장 `when`의 범위 검사, 22장 리스트에서도 똑같이 써요. "안에 있나?"라고 읽으면 돼요.

## 7. 거꾸로 돌기

```kotlin
for (i in scores.size - 1 downTo 0) {
    print("${scores[i]} ")
}
println()
// 95 68 77 85 90
```

마지막 번호(`size - 1`)부터 0까지 `downTo`(13장)로 내려가요. `scores.indices.reversed()`라고 써도 같아요.

## 8. 두 배열을 같은 번호로 짝짓기

이름과 점수를 따로 담은 배열 두 개가 있다면, **같은 번호끼리** 한 사람의 정보예요.

```kotlin
val names = arrayOf("민수", "영희", "철수")
val points = arrayOf(80, 95, 70)

for (i in names.indices) {
    println("${names[i]}: ${points[i]}점")
}
```

실행 결과:

```
민수: 80점
영희: 95점
철수: 70점
```

> 이렇게 배열 두 개를 나란히 쓰면 하나만 지우거나 순서를 바꿀 때 짝이 어긋나기 쉬워요.
> 28·29장에서 이름과 점수를 **하나로 묶는 클래스**를 배우면 더 안전하게 쓸 수 있어요.

## 9. 없는 칸을 꺼내면?

```kotlin
val small = arrayOf(1, 2, 3)
println(small[3])
```

```
Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
```

해석: "배열 번호(Index)가 범위를 벗어났어요(Out Of Bounds). 3번을 찾았는데 길이는 3이에요."
길이가 3이면 번호는 0, 1, 2까지예요. 에러 메시지에 **어떤 번호를 찾았는지와 길이**가 같이 나오니 꼭 읽어 보세요.

## 꼭 기억할 것

1. `arrayOf(값, 값, ...)`로 만들고, `배열[번호]`로 꺼내요. 번호는 0부터!
2. 칸의 개수는 `size`, 마지막 번호는 `size - 1`
3. `for (값 in 배열)` 또는 `for (i in 배열.indices)`로 하나씩 다뤄요.
4. 출력할 때는 `contentToString()`
5. 찾기는 `값 in 배열`, `indexOf(값)` (없으면 `-1`)

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `scores[5]` (5칸짜리 배열) | 번호는 0~4까지예요. 실행하면 `ArrayIndexOutOfBoundsException` 에러가 나요. |
| `println(scores)` | 이상한 글자가 나와요. → `scores.contentToString()` |
| `scores.size()` | `size`는 괄호를 붙이지 않아요. |
| `for (i in 0..scores.size)` | 마지막 번호를 넘어가요. → `scores.indices` 또는 `0 until scores.size` |
| `for (i in scores.size downTo 0)` | 첫 번째가 없는 번호예요. 거꾸로는 `size - 1`부터 |
| `arrayOf(1, 2) == arrayOf(1, 2)` 가 `true`일 거라 생각 | 배열의 `==`는 내용이 아니라 "같은 배열인지"를 봐서 `false`예요. 내용 비교는 `contentEquals` |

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

### 연습 6. 거꾸로 출력하기

```kotlin
val letters = arrayOf("가", "나", "다", "라", "마")
for (i in letters.size - 1 downTo 0) {
    print("${letters[i]} ")
}
println()
// 마 라 다 나 가
```

### 연습 7. 이름과 점수 짝지어 최고점 찾기

```kotlin
val names = arrayOf("민수", "영희", "철수", "지수")
val points = arrayOf(82, 95, 70, 88)

var best = 0   // 최고점 학생의 번호
for (i in names.indices) {
    println("${names[i]}: ${points[i]}점")
    if (points[i] > points[best]) {
        best = i
    }
}
println("1등: ${names[best]} (${points[best]}점)")   // 1등: 영희 (95점)
```

해석: 점수 대신 **번호**를 기억해 두면, 그 번호로 이름과 점수를 둘 다 꺼낼 수 있어요.

### 연습 8. 입력한 숫자가 배열에 있는지

```kotlin
val lucky = arrayOf(3, 7, 12, 25, 31)
print("숫자: ")
val n = readln().toInt()
if (n in lucky) {
    println("행운의 숫자! ${lucky.indexOf(n) + 1}번째에 있어요.")
} else {
    println("아쉽지만 없어요.")
}
```
