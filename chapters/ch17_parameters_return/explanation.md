# Chapter 17. 매개변수와 반환값

## 이번 장에서 배울 것

- 함수에 값을 **넘겨주는** 매개변수
- 함수가 결과를 **돌려주는** 반환값 (`return`)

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

## 4. 돌려주는 값이 없는 함수

16장에서 만든 `printLine()`처럼 값을 돌려주지 않는 함수는 반환 자료형을 안 적어요.
(사실 `Unit`이라는 "아무것도 아님" 자료형이 숨어 있어요.)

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

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `fun greet(name)` | 매개변수에 자료형이 없어요. → `name: String` |
| `fun add(a: Int, b: Int) { return a + b }` | 반환 자료형이 없어요. → `): Int {` |
| `fun add(...): Int { println(a + b) }` | `: Int`라고 했으니 `return`이 꼭 있어야 해요. |
| `printInfo(20, "민수")` | 순서가 바뀌었어요. 매개변수 순서대로 넘겨야 해요. |
| `val x = printLine()`로 값 기대 | 반환값이 없는 함수는 쓸 만한 값을 돌려주지 않아요. |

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
