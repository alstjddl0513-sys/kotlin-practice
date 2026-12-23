# Chapter 19. 한 줄 함수와 함수 나눠 쓰기

## 이번 장에서 배울 것

- 짧은 함수를 한 줄로 쓰는 법 (**한 줄 함수**)
- 변수를 쓸 수 있는 범위 (**스코프**)
- 긴 코드를 작은 함수로 **나눠 쓰는** 연습
- 이미 만든 함수를 **조합해서** 새 함수 만들기
- 이름은 같고 매개변수가 다른 함수 (**오버로딩**)

## 1. 한 줄 함수

함수가 `return` 한 줄뿐이라면 더 짧게 쓸 수 있어요.

```kotlin
// 원래 모양
fun square(n: Int): Int {
    return n * n
}

// 한 줄 함수
fun square(n: Int): Int = n * n
```

중괄호와 `return`을 지우고 `=` 뒤에 결과를 바로 써요.
게다가 반환 자료형도 코틀린이 추측할 수 있어서 생략해도 돼요.

```kotlin
fun square(n: Int) = n * n             // Int 를 돌려준다고 알아서 추측
fun isEven(n: Int) = n % 2 == 0        // Boolean
fun greeting(name: String) = "안녕, $name!"   // String
```

`if` 식이나 `when` 식(11·12장)과 함께 쓰면 아주 깔끔해요.

```kotlin
fun maxOf2(a: Int, b: Int) = if (a > b) a else b

fun dayName(day: Int) = when (day) {
    1 -> "월"
    2 -> "화"
    else -> "?"
}
```

> 💡 처음에는 원래 모양이 더 읽기 쉬울 수 있어요. 둘 다 같은 뜻이니 편한 쪽을 쓰세요.

## 2. 스코프: 변수는 자기 중괄호 안에서만 살아요

```kotlin
fun makeGreeting() {
    val message = "안녕"
    println(message)     // ⭕ 같은 함수 안이라 쓸 수 있어요.
}

fun main() {
    makeGreeting()
    println(message)     // ❌ 에러! message는 makeGreeting 안에서만 살아 있어요.
}
```

변수는 **만들어진 중괄호 `{ }` 안에서만** 쓸 수 있어요. 이 범위를 **스코프**라고 해요.

- 함수 안에서 만든 변수 → 그 함수 안에서만
- `if`, `for` 중괄호 안에서 만든 변수 → 그 중괄호 안에서만

```kotlin
fun main() {
    for (i in 1..3) {
        val doubled = i * 2
        println(doubled)   // ⭕
    }
    println(doubled)       // ❌ 에러! for 중괄호 밖이에요.
}
```

그래서 다른 함수의 값이 필요하면 **매개변수로 넘기고, `return`으로 돌려받아요.**
함수끼리 주고받는 통로는 매개변수와 반환값이에요.

> 💡 서로 다른 함수에 같은 이름의 변수가 있어도 괜찮아요. 서로 다른 상자예요.

## 3. 함수로 나눠 쓰기 ⭐

### 나누기 전: `main` 하나에 다 들어 있는 코드

```kotlin
fun main() {
    print("국어 점수: ")
    val korean = readln().toInt()
    print("영어 점수: ")
    val english = readln().toInt()
    print("수학 점수: ")
    val math = readln().toInt()

    val average = (korean + english + math) / 3.0

    val grade = if (average >= 90) "A" else if (average >= 80) "B" else if (average >= 70) "C" else "F"

    println("평균: $average")
    println("학점: $grade")
}
```

동작은 하지만, "입력 → 계산 → 판정 → 출력"이 한 덩어리로 섞여 있어요.

### 나눈 후: 할 일마다 함수 하나

```kotlin
fun readScore(subject: String): Int {
    print("$subject 점수: ")
    return readln().toInt()
}

fun average(a: Int, b: Int, c: Int) = (a + b + c) / 3.0

fun grade(avg: Double) = when {
    avg >= 90 -> "A"
    avg >= 80 -> "B"
    avg >= 70 -> "C"
    else -> "F"
}

fun main() {
    val korean = readScore("국어")
    val english = readScore("영어")
    val math = readScore("수학")

    val avg = average(korean, english, math)

    println("평균: $avg")
    println("학점: ${grade(avg)}")
}
```

### 무엇이 좋아졌나요?

| | 좋아진 점 |
| --- | --- |
| 읽기 | `main`만 봐도 "점수 3개 읽고 → 평균 내고 → 학점 출력"이 한눈에 보여요. |
| 중복 제거 | 입력받는 코드 3번 → `readScore` 함수 하나로 |
| 고치기 | 학점 기준이 바뀌면 `grade` 함수만 고치면 돼요. |
| 재사용 | `average`, `grade`는 다른 프로그램에서도 쓸 수 있어요. |

### 함수로 나누는 요령

1. **같은 코드가 두 번 이상** 나오면 → 함수로
2. **한 가지 일**을 하는 덩어리 → 함수로 (입력, 계산, 출력...)
3. 함수 이름만 보고 **무슨 일을 하는지** 알 수 있게 지어요.

## 4. 함수를 조합해서 새 함수 만들기

작은 함수를 잘 만들어 두면, 그걸 **레고 블록처럼 조합해서** 새 함수를 쉽게 만들 수 있어요.

```kotlin
fun isEven(n: Int) = n % 2 == 0
fun isOdd(n: Int) = !isEven(n)              // isEven 을 뒤집기만 하면 돼요.

fun square(n: Int) = n * n
fun sumOfSquares(a: Int, b: Int) = square(a) + square(b)

fun main() {
    println(isOdd(7))              // true
    println(sumOfSquares(3, 4))    // 25
}
```

`isOdd`를 `n % 2 != 0`으로 새로 쓸 수도 있지만, 이미 검증된 `isEven`을 재사용하면 **실수할 곳이 줄어요**.
나중에 `isEven`을 고치면 `isOdd`도 함께 맞게 바뀌어요.

## 5. 이름은 같고 매개변수가 다른 함수 (오버로딩)

16장에서 같은 이름의 함수를 두 번 만들면 `conflicting overloads` 에러가 난다고 했죠?
그런데 **매개변수의 개수나 자료형이 다르면** 같은 이름으로 만들 수 있어요. 이걸 **오버로딩(overloading)** 이라고 해요.

```kotlin
fun area(side: Int) = side * side          // 정사각형: 한 변
fun area(width: Int, height: Int) = width * height   // 직사각형: 가로, 세로

fun main() {
    println(area(4))       // 16  ← 매개변수 1개짜리가 불려요.
    println(area(3, 5))    // 15  ← 매개변수 2개짜리가 불려요.
}
```

코틀린은 **넘겨준 인자의 모양**을 보고 어떤 `area`를 부를지 골라요.
사실 `println`도 오버로딩된 함수예요. 그래서 `println("글자")`, `println(3)`, `println(true)`가 모두 돼요.

| | 같은 이름 두 번 = 에러 | 오버로딩 = 괜찮음 |
| --- | --- | --- |
| 예 | `fun hello()` 와 `fun hello()` | `fun area(side: Int)` 와 `fun area(width: Int, height: Int)` |
| 차이 | 매개변수 모양이 똑같아요 | 매개변수 개수(또는 자료형)가 달라요 |

> ⚠️ 반환 자료형만 다른 건 오버로딩이 안 돼요. 코틀린이 호출 모양만 보고 구별할 수 없으니까요.

## 꼭 기억할 것

1. `fun 이름(매개변수) = 결과` — 한 줄 함수
2. 변수는 자기가 만들어진 중괄호 안에서만 쓸 수 있어요.
3. 함수끼리는 매개변수와 반환값으로 값을 주고받아요.
4. 함수 하나는 한 가지 일만!
5. 작은 함수를 조합하면 새 함수를 쉽게 만들 수 있어요.
6. 매개변수 개수나 자료형이 다르면 같은 이름의 함수를 여러 개 만들 수 있어요. (오버로딩)

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `fun square(n: Int) = return n * n` | 한 줄 함수에는 `return`을 쓰지 않아요. |
| `fun square(n: Int): Int = { n * n }` | 중괄호를 쓰면 다른 뜻(람다, 26장)이 돼요. 중괄호 없이 쓰세요. |
| 다른 함수의 변수를 그냥 사용 | 스코프 밖이라 에러예요. 매개변수로 넘기세요. |
| 반복문 안에서 만든 변수를 밖에서 사용 | 마찬가지로 스코프 밖이에요. |
| `fun area(a: Int)` 와 `fun area(b: Int)` | 매개변수 이름만 다르고 모양(Int 하나)이 같아서 `conflicting overloads` 에러예요. |

## 연습 문제 정답

### 연습 1. 한 줄 함수로 바꾸기

```kotlin
fun cube(n: Int) = n * n * n
fun isPositive(n: Int) = n > 0
fun absolute(n: Int) = if (n < 0) -n else n

fun main() {
    println(cube(3))          // 27
    println(isPositive(-5))   // false
    println(absolute(-7))     // 7
}
```

### 연습 2. 섭씨 → 화씨 변환 함수 (화씨 = 섭씨 × 1.8 + 32)

```kotlin
fun toFahrenheit(celsius: Double) = celsius * 1.8 + 32

fun main() {
    println(toFahrenheit(0.0))     // 32.0
    println(toFahrenheit(100.0))   // 212.0
}
```

### 연습 3. 스코프 에러 고치기

틀린 코드:

```kotlin
fun calculateTotal() {
    val total = 3000 * 4
}

fun main() {
    calculateTotal()
    println(total)   // ❌ 에러
}
```

고친 코드 (값을 `return`으로 돌려받기):

```kotlin
fun calculateTotal(): Int {
    val total = 3000 * 4
    return total
}

fun main() {
    val total = calculateTotal()
    println(total)   // 12000
}
```

### 연습 4. 쇼핑 프로그램을 함수로 나누기

```kotlin
fun readNumber(message: String): Int {
    print(message)
    return readln().toInt()
}

fun totalPrice(price: Int, count: Int) = price * count

fun discount(total: Int) = if (total >= 50000) total / 10 else 0

fun printReceipt(total: Int, discountAmount: Int) {
    println("==========")
    println("합계: ${total}원")
    println("할인: ${discountAmount}원")
    println("결제: ${total - discountAmount}원")
    println("==========")
}

fun main() {
    val price = readNumber("가격: ")
    val count = readNumber("수량: ")
    val total = totalPrice(price, count)
    printReceipt(total, discount(total))
}
```

### 연습 5. 함수 조합하기

```kotlin
fun isEven(n: Int) = n % 2 == 0
fun isOdd(n: Int) = !isEven(n)
fun square(n: Int) = n * n
fun sumOfSquares(a: Int, b: Int) = square(a) + square(b)

fun main() {
    println(isOdd(7))              // true
    println(isOdd(10))             // false
    println(sumOfSquares(3, 4))    // 25
}
```

> 연습장에서는 따라 쓰기 1에서 `square`, `isEven`을 이미 만들었으니 `isOdd`, `sumOfSquares`만 새로 만드세요.

### 연습 6. 오버로딩으로 넓이 구하기

```kotlin
fun area(side: Int) = side * side
fun area(width: Int, height: Int) = width * height
fun area(radius: Double) = radius * radius * 3.14

fun main() {
    println(area(4))       // 16
    println(area(3, 5))    // 15
    println(area(2.0))     // 12.56
}
```

세 번째 `area`는 매개변수 개수는 첫 번째와 같지만 **자료형(`Double`)** 이 달라서 구별돼요.

> 연습장에서는 따라 쓰기 5에서 앞의 두 `area`를 이미 만들었으니 `area(radius: Double)`만 새로 만드세요.

### 연습 7. 구구단 프로그램을 함수로 나누기

```kotlin
fun printDan(dan: Int) {
    println("=== ${dan}단 ===")
    for (i in 1..9) {
        println("$dan x $i = ${dan * i}")
    }
}

fun printTable(from: Int, to: Int) {
    for (dan in from..to) {
        printDan(dan)
    }
}

fun main() {
    printTable(2, 3)
}
```

해석: 한 단을 출력하는 일(`printDan`)과 여러 단을 차례로 부르는 일(`printTable`)을 나눴어요. 7단만 보고 싶으면 `printDan(7)`만 부르면 돼요.
