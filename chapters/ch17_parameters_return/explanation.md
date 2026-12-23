# Chapter 17. 매개변수와 반환값

## 이번 장에서 배울 것

- 함수에 값을 **넘겨주는** 매개변수
- 함수가 결과를 **돌려주는** 반환값 (`return`)
- `Boolean`을 돌려주는 함수를 `if` 조건에 바로 쓰기
- 매개변수는 바꿀 수 없다는 것, 모든 길에 `return`이 있어야 한다는 것

## 큰 그림: 함수는 자판기

```
   돈, 버튼 번호          자판기          음료수
  ──────────────▶  [ 함수가 하는 일 ]  ──────────────▶
     매개변수(입력)                        반환값(출력)
```

- **매개변수**: 함수에 넣어 주는 재료
- **반환값**: 함수가 일을 마치고 돌려주는 결과

## 1. 매개변수: 함수에 값 넘겨주기

```kotlin
fun greet(name: String) {
    println("안녕하세요, ${name}님!")
}

fun main() {
    greet("민수")
    greet("영희")
}
```

실행 결과:

```
안녕하세요, 민수님!
안녕하세요, 영희님!
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `name: String` | 이 함수는 `String` 하나를 받아서 `name`이라는 이름으로 쓰겠다는 뜻이에요. 이게 **매개변수**예요. |
| `greet("민수")` | 함수를 호출하면서 `"민수"`를 넘겨줘요. 넘겨주는 값을 **인자**라고 해요. |

`greet("민수")`를 호출하면 함수 안에서 `name`에 `"민수"`가 들어간 채로 실행돼요.

### 매개변수 여러 개

쉼표로 구분해요. **순서대로** 들어가요.

```kotlin
fun printInfo(name: String, age: Int) {
    println("${name}님은 ${age}살입니다.")
}

fun main() {
    printInfo("민수", 20)   // name = "민수", age = 20
}
```

> ⚠️ 매개변수에는 **자료형을 꼭 적어야** 해요. `fun greet(name)`은 에러예요.

## 2. 반환값: 함수가 결과 돌려주기

```kotlin
fun add(a: Int, b: Int): Int {
    return a + b
}

fun main() {
    val result = add(3, 5)
    println(result)          // 8
    println(add(10, 20))     // 30
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `): Int` | 괄호 뒤의 `: Int`는 "이 함수는 **Int를 돌려준다**"는 뜻이에요. **반환 자료형**이라고 해요. |
| `return a + b` | `a + b`를 계산해서 그 값을 **돌려줘요**. |
| `val result = add(3, 5)` | `add(3, 5)`가 돌려준 `8`이 이 자리에 들어가서 `val result = 8`이 돼요. |

**함수 호출 자리가 반환값으로 바뀐다**고 생각하면 쉬워요.

```kotlin
val total = add(3, 5) * 2
//          ─────────
//              8      * 2  →  16
```

### `println`과 `return`의 차이 ⭐ 헷갈리기 쉬워요

```kotlin
fun addAndPrint(a: Int, b: Int) {
    println(a + b)       // 화면에 보여 주기만 해요. 값은 사라져요.
}

fun add(a: Int, b: Int): Int {
    return a + b         // 값을 돌려줘요. 받아서 다시 쓸 수 있어요.
}
```

| | `println` | `return` |
| --- | --- | --- |
| 하는 일 | 화면에 **보여 주기** | 호출한 곳에 값을 **돌려주기** |
| 결과를 변수에 저장? | ❌ | ⭕ |
| 결과로 또 계산? | ❌ | ⭕ |

## 3. `return`은 함수를 즉시 끝내요

```kotlin
fun checkAge(age: Int): String {
    if (age >= 19) {
        return "성인"     // 여기서 함수가 끝나요.
    }
    return "미성년자"     // 위에서 return 안 됐을 때만 여기까지 와요.
}
```

### 모든 길에 `return`이 있어야 해요

반환 자료형을 적었다면, **어떤 경우에도** 값을 돌려줘야 해요.

```kotlin
fun sign(n: Int): String {
    if (n > 0) {
        return "양수"
    }
    // n 이 0 이하면? 돌려줄 값이 없어요!
}
```

```
error: missing return statement.
```

해석: "`return`문이 빠졌어요(missing)." → `if`가 거짓일 때도 `return "양수 아님"`처럼 돌려줄 값을 정해 주세요.

## 4. 돌려주는 값이 없는 함수

16장에서 만든 `printLine()`처럼 값을 돌려주지 않는 함수는 반환 자료형을 안 적어요.
(사실 `Unit`이라는 "아무것도 아님" 자료형이 숨어 있어요.)

## 5. `Boolean`을 돌려주는 함수는 `if`에 바로 넣어요

```kotlin
fun isAdult(age: Int): Boolean {
    return age >= 19
}

fun main() {
    if (isAdult(25)) {
        println("입장하세요.")
    }
    if (!isAdult(15)) {
        println("보호자와 함께 오세요.")
    }
}
```

`isAdult(25)`가 `true`로 바뀌니까 `if (true)`가 되는 거예요. `== true`를 붙일 필요가 없어요.
이름을 `is...`로 지으면 `if (isAdult(age))`가 "만약 어른이면"이라는 문장처럼 읽혀요.

## 6. 매개변수는 `val`이에요

```kotlin
fun addOne(n: Int) {
    n = n + 1   // ❌
}
```

```
error: 'val' cannot be reassigned.
```

매개변수는 03장의 `val`처럼 **바꿀 수 없어요**. 넘겨받은 값을 바꿔 가며 쓰고 싶으면 `var` 변수를 하나 새로 만들어 옮겨 담으세요.

```kotlin
fun countDown(start: Int) {
    var n = start
    while (n > 0) {
        print("$n ")
        n--
    }
    println("끝!")
}
// countDown(3) → 3 2 1 끝!
```

## 함수 모양 정리

```kotlin
fun 함수이름(매개변수1: 자료형, 매개변수2: 자료형): 반환자료형 {
    // 할 일
    return 돌려줄값
}
```

## 꼭 기억할 것

1. 매개변수는 `(이름: 자료형)`, 여러 개면 쉼표로
2. 반환값이 있으면 괄호 뒤에 `: 자료형`, 안에서 `return 값`
3. `println`은 보여 주기만, `return`은 값을 돌려주기
4. 반환 자료형을 적었으면 모든 경우에 `return`이 있어야 해요.
5. 매개변수는 `val`이라 바꿀 수 없어요. 바꾸려면 `var` 변수에 옮겨 담아요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `fun greet(name)` | 매개변수에 자료형이 없어요. → `name: String` |
| `fun add(a: Int, b: Int) { return a + b }` | 반환 자료형이 없어요. → `): Int {` |
| `fun add(...): Int { println(a + b) }` | `: Int`라고 했으니 `return`이 꼭 있어야 해요. |
| `printInfo(20, "민수")` | 순서가 바뀌었어요. 매개변수 순서대로 넘겨야 해요. |
| `val x = printLine()`로 값 기대 | 반환값이 없는 함수는 쓸 만한 값을 돌려주지 않아요. |
| `if` 안에만 `return`이 있음 | `missing return statement.` → 조건이 거짓일 때의 `return`도 쓰세요. |
| 매개변수에 `n = n + 1` | `'val' cannot be reassigned.` → `var n2 = n` 처럼 새 변수에 옮겨요. |
| `if (isAdult(age) == true)` | 틀리진 않지만 `== true`는 필요 없어요. → `if (isAdult(age))` |

## 연습 문제 정답

### 연습 1. 제곱을 돌려주는 함수

```kotlin
fun square(n: Int): Int {
    return n * n
}

fun main() {
    println(square(5))   // 25
    println(square(12))  // 144
}
```

### 연습 2. 짝수인지 `Boolean`으로 돌려주는 함수

```kotlin
fun isEven(n: Int): Boolean {
    return n % 2 == 0
}

fun main() {
    println(isEven(4))   // true
    println(isEven(7))   // false
}
```

### 연습 3. 두 수 중 큰 수를 돌려주는 함수

```kotlin
fun maxOf2(a: Int, b: Int): Int {
    if (a > b) {
        return a
    }
    return b
}

fun main() {
    println(maxOf2(3, 9))    // 9
    println(maxOf2(15, 2))   // 15
}
```

### 연습 4. 원의 넓이 (반지름 × 반지름 × 3.14)

```kotlin
fun circleArea(radius: Double): Double {
    return radius * radius * 3.14
}

fun main() {
    println(circleArea(2.0))   // 12.56
}
```

### 연습 5. 점수를 받아 학점을 돌려주는 함수

```kotlin
fun getGrade(score: Int): String {
    if (score >= 90) {
        return "A"
    } else if (score >= 80) {
        return "B"
    } else if (score >= 70) {
        return "C"
    }
    return "F"
}

fun main() {
    print("점수: ")
    val score = readln().toInt()
    println("학점: ${getGrade(score)}")
}
```

### 연습 6. (도전) 반환값끼리 계산하기

```kotlin
fun add(a: Int, b: Int): Int {
    return a + b
}

fun square(n: Int): Int {
    return n * n
}

fun main() {
    println(square(add(2, 3)))   // 25
}
```

해석: 안쪽부터 계산해요. `add(2, 3)` → `5`, 그다음 `square(5)` → `25`

### 연습 7. BMI 계산 함수

```kotlin
fun bmi(weight: Double, height: Double): Double {
    return weight / (height * height)
}

fun main() {
    val result = bmi(65.0, 1.70)
    println("BMI: ${"%.1f".format(result)}")   // BMI: 22.5
}
```

`height`는 미터 단위예요. 반환값을 받아서 05장의 `"%.1f".format()`으로 보기 좋게 잘랐어요.

### 연습 8. `Boolean` 함수를 조건으로 쓰기

```kotlin
fun isAdult(age: Int): Boolean {
    return age >= 19
}

fun main() {
    print("나이: ")
    val age = readln().toInt()
    if (isAdult(age)) {
        println("입장하세요.")
    } else {
        println("보호자와 함께 오세요.")
    }
}
```

> 연습장에서는 따라 쓰기 6에서 이미 `isAdult`를 만들었으니 다시 만들지 말고 그대로 호출하세요.

### 연습 9. 에러 고치기

```kotlin
// ❌ 틀린 코드
fun doubleIt(n: Int): Int {
    n = n * 2
}
```

```kotlin
// ✅ 고친 코드
fun doubleIt(n: Int): Int {
    return n * 2
}

fun main() {
    println(doubleIt(21))   // 42
}
```

| 틀린 곳 | 에러 | 고친 방법 |
| --- | --- | --- |
| `n = n * 2` | `'val' cannot be reassigned.` | 매개변수는 바꾸지 말고 계산 결과를 바로 돌려줘요. |
| `return`이 없음 | `missing return statement.` | `return n * 2` |
