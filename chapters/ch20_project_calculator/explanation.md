# Chapter 20. 미니 프로젝트: 계산기

## 이번 장에서 할 것

지금까지 배운 것을 **모두 합쳐서** 진짜 쓸 수 있는 계산기를 만들어요.

| 쓰는 것 | 배운 장 |
| --- | --- |
| 입력받기, 형 변환 | 07, 08장 |
| `when` | 12장 |
| `while (true)` + `break` | 15장 |
| 함수, 매개변수, 반환값 | 16~19장 |

## 완성하면 이렇게 동작해요

```
===== 코틀린 계산기 =====
첫 번째 숫자: 12
연산자 (+, -, *, /): *
두 번째 숫자: 3
결과: 12.0 * 3.0 = 36.0
계속할까요? (y/n): y
첫 번째 숫자: 10
연산자 (+, -, *, /): /
두 번째 숫자: 0
0으로 나눌 수 없어요!
계속할까요? (y/n): n
계산기를 종료합니다.
```

## 프로그램 설계하기

코드를 쓰기 전에 **어떤 함수가 필요한지** 먼저 생각해요. 19장에서 배운 "할 일마다 함수 하나"예요.

| 함수 | 하는 일 |
| --- | --- |
| `readNumber(message)` | 안내 문구를 보여 주고 숫자를 입력받아 돌려줘요. |
| `readOperator()` | 연산자를 입력받아 돌려줘요. |
| `calculate(a, op, b)` | 계산 결과를 돌려줘요. |
| `main()` | 위 함수들을 차례로 부르고, 반복을 관리해요. |

## 단계 1. 숫자 입력 함수

```kotlin
fun readNumber(message: String): Double {
    print(message)
    return readln().toDouble()
}
```

나누기에서 소수점이 나와야 하니 `Int`가 아니라 `Double`로 받아요. (05장: 정수끼리 나누면 소수점이 사라졌죠?)

## 단계 2. 연산자 입력 함수

```kotlin
fun readOperator(): String {
    print("연산자 (+, -, *, /): ")
    return readln()
}
```

연산자는 글자니까 형 변환 없이 그대로 돌려줘요.

## 단계 3. 계산 함수

```kotlin
fun calculate(a: Double, op: String, b: Double): Double {
    return when (op) {
        "+" -> a + b
        "-" -> a - b
        "*" -> a * b
        "/" -> a / b
        else -> 0.0
    }
}
```

### 해석

- `return when (op) { ... }` → `when` 식(12장)의 결과를 바로 `return`해요.
- `op`가 `"+"`면 `a + b`가 결과가 되고, 그 값이 돌려져요.
- `else -> 0.0` → 이상한 연산자가 들어오면 일단 0.0을 돌려줘요. (main에서 미리 걸러 낼 거예요)

## 단계 4. `main`에서 조립하기

```kotlin
fun main() {
    println("===== 코틀린 계산기 =====")

    while (true) {
        val a = readNumber("첫 번째 숫자: ")
        val op = readOperator()
        val b = readNumber("두 번째 숫자: ")

        if (op != "+" && op != "-" && op != "*" && op != "/") {
            println("지원하지 않는 연산자예요!")
        } else if (op == "/" && b == 0.0) {
            println("0으로 나눌 수 없어요!")
        } else {
            val result = calculate(a, op, b)
            println("결과: $a $op $b = $result")
        }

        print("계속할까요? (y/n): ")
        if (readln() == "n") {
            println("계산기를 종료합니다.")
            break
        }
    }
}
```

### 흐름 따라가기

1. 제목을 한 번 출력해요.
2. `while (true)`로 무한 반복을 시작해요.
3. 숫자 → 연산자 → 숫자를 차례로 입력받아요.
4. **먼저 문제가 있는지 검사해요.**
   - 모르는 연산자면 → 안내만 하고 계산하지 않아요.
   - 0으로 나누려 하면 → 안내만 하고 계산하지 않아요.
   - 문제가 없으면 → `calculate`로 계산해서 출력해요.
5. 계속할지 물어봐서 `n`이면 `break`로 빠져나와요. 아니면 3번으로 돌아가요.

### 왜 0으로 나누기를 따로 검사할까?

`Double`을 0.0으로 나누면 에러 대신 `Infinity`(무한대)라는 이상한 값이 나와요.
사용자에게 이런 값을 보여 주는 것보다, **미리 검사해서 친절하게 알려 주는 것**이 좋은 프로그램이에요.

> 💡 이렇게 "잘못된 입력이 들어오면 어떡하지?"를 미리 생각하는 것을 **예외 상황 처리**라고 해요. 프로그램을 만들 때 아주 중요한 습관이에요.

## 전체 코드

```kotlin
fun readNumber(message: String): Double {
    print(message)
    return readln().toDouble()
}

fun readOperator(): String {
    print("연산자 (+, -, *, /): ")
    return readln()
}

fun calculate(a: Double, op: String, b: Double): Double {
    return when (op) {
        "+" -> a + b
        "-" -> a - b
        "*" -> a * b
        "/" -> a / b
        else -> 0.0
    }
}

fun main() {
    println("===== 코틀린 계산기 =====")

    while (true) {
        val a = readNumber("첫 번째 숫자: ")
        val op = readOperator()
        val b = readNumber("두 번째 숫자: ")

        if (op != "+" && op != "-" && op != "*" && op != "/") {
            println("지원하지 않는 연산자예요!")
        } else if (op == "/" && b == 0.0) {
            println("0으로 나눌 수 없어요!")
        } else {
            val result = calculate(a, op, b)
            println("결과: $a $op $b = $result")
        }

        print("계속할까요? (y/n): ")
        if (readln() == "n") {
            println("계산기를 종료합니다.")
            break
        }
    }
}
```

## 더 다듬기 1. 결과를 깔끔하게 보여 주기

지금 계산기는 `12 * 3`의 결과를 `36.0`으로 보여 줘요. 정수로 딱 떨어지면 `36`, 소수면 `3.33`처럼 보여 주면 더 자연스럽겠죠?

```kotlin
fun formatResult(x: Double): String {
    return if (x % 1.0 == 0.0) {
        x.toInt().toString()     // 36.0 → "36"
    } else {
        "%.2f".format(x)         // 3.3333... → "3.33"
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `x % 1.0` | 1로 나눈 나머지 = **소수점 아래 부분**이에요. `36.0 % 1.0`은 `0.0`, `3.5 % 1.0`은 `0.5` |
| `x.toInt().toString()` | 08장: 정수로 바꾼 뒤 문자열로 |
| `"%.2f".format(x)` | 05장: 소수점 둘째 자리까지 |

`main`의 출력 줄을 이렇게 바꾸면 돼요.

```kotlin
println("결과: ${formatResult(a)} $op ${formatResult(b)} = ${formatResult(result)}")
// 결과: 12 * 3 = 36
// 결과: 10 / 3 = 3.33
```

이렇게 **보여 주는 일만 하는 함수**를 따로 두면, 나중에 표시 방식을 바꿀 때 이 함수만 고치면 돼요. (16장: 고칠 곳은 한 곳)

## 더 다듬기 2. `y/n` 을 너그럽게 받기

사용자가 `N`(대문자)이나 ` n `(띄어쓰기 포함)을 입력하면 지금 계산기는 종료되지 않아요. 07장의 `trim()`과 06장의 `lowercase()`를 이어 붙이면 해결돼요.

```kotlin
print("계속할까요? (y/n): ")
val answer = readln().trim().lowercase()
if (answer == "n") {
    println("계산기를 종료합니다.")
    break
}
```

`" N "` → `trim()` → `"N"` → `lowercase()` → `"n"` 이 돼서 종료돼요.

## 더 다듬기 3. 직접 테스트해 보기

프로그램을 다 만들었으면 **일부러 이상한 값을 넣어 보는 것**이 중요해요. 아래 표를 하나씩 해 보고 결과를 확인하세요.

| 입력 | 기대하는 결과 |
| --- | --- |
| `12`, `*`, `3` | `36` (또는 `36.0`) |
| `10`, `/`, `4` | `2.5` (또는 `2.50`) |
| `10`, `/`, `0` | 0으로 나눌 수 없어요! |
| `5`, `^`, `2` | 지원하지 않는 연산자예요! |
| 계속할까요?에 `N` | (다듬기 2를 했다면) 종료 |
| 숫자 자리에 `abc` | `NumberFormatException`으로 멈춰요. (25장 `toDoubleOrNull()`로 해결해요) |

> 💡 이렇게 "정상 입력, 경계 입력(0), 잘못된 입력"을 나눠서 확인해 보면 좋아요. 이런 확인을 **테스트**라고 해요.

## 1~20장 졸업 체크리스트

이 계산기를 **보지 않고** 처음부터 혼자 만들 수 있다면 2부·3부를 완전히 이해한 거예요!

- [ ] 입력받은 문자열을 숫자로 바꿀 수 있다.
- [ ] `when`으로 여러 경우를 나눌 수 있다.
- [ ] `while (true)`와 `break`로 반복을 끝낼 수 있다.
- [ ] 매개변수와 반환값이 있는 함수를 만들 수 있다.
- [ ] 잘못된 입력을 `if`로 미리 걸러 낼 수 있다.

## 연습 문제 정답

### 연습 1. 나머지 연산자 `%` 추가하기

바꿀 곳은 세 군데예요.

```kotlin
fun readOperator(): String {
    print("연산자 (+, -, *, /, %): ")       // ① 안내 문구
    return readln()
}

fun calculate(a: Double, op: String, b: Double): Double {
    return when (op) {
        "+" -> a + b
        "-" -> a - b
        "*" -> a * b
        "/" -> a / b
        "%" -> a % b                         // ② 계산 추가
        else -> 0.0
    }
}
```

`main` 안의 검사 부분 (나머지 줄은 그대로예요):

```kotlin
if (op != "+" && op != "-" && op != "*" && op != "/" && op != "%") {   // ③ 허용 목록에 % 추가
    println("지원하지 않는 연산자예요!")
} else if ((op == "/" || op == "%") && b == 0.0) {                      // 0 검사에도 % 추가
    println("0으로 나눌 수 없어요!")
} else {
    val result = calculate(a, op, b)
    println("결과: $a $op $b = $result")
}
```

### 연습 2. 계산 횟수 세기

```kotlin
fun main() {
    var count = 0                                  // 반복문 밖에서 준비

    while (true) {
        // ... 입력과 검사는 그대로 ...
        val a = readNumber("첫 번째 숫자: ")
        val op = readOperator()
        val b = readNumber("두 번째 숫자: ")
        val result = calculate(a, op, b)
        println("결과: $result")
        count++                                     // 계산할 때마다 1 증가

        print("계속할까요? (y/n): ")
        if (readln() == "n") {
            println("총 ${count}번 계산했어요. 계산기를 종료합니다.")
            break
        }
    }
}
```

### 연습 3. 연산자 검사를 함수로 빼기

```kotlin
fun isValidOperator(op: String) = op == "+" || op == "-" || op == "*" || op == "/"

fun main() {
    val op = readOperator()
    if (!isValidOperator(op)) {
        println("지원하지 않는 연산자예요!")
    }
}
```

`main`이 훨씬 읽기 쉬워져요. 함수 이름이 `is...`로 시작하고 `Boolean`을 돌려주면, `if (!isValidOperator(op))`처럼 문장처럼 읽혀요.

### 연습 4. (도전) 이전 결과에 이어서 계산하기

```kotlin
fun main() {
    println("===== 이어서 계산하는 계산기 =====")
    var current = readNumber("시작 숫자: ")

    while (true) {
        print("연산자 (+, -, *, /, 끝내려면 q): ")
        val op = readln()
        if (op == "q") {
            println("최종 결과: $current")
            break
        }
        if (!isValidOperator(op)) {
            println("지원하지 않는 연산자예요!")
            continue
        }

        val b = readNumber("숫자: ")
        if (op == "/" && b == 0.0) {
            println("0으로 나눌 수 없어요!")
            continue
        }

        current = calculate(current, op, b)
        println("현재 값: $current")
    }
}
```

실행 화면:

```
===== 이어서 계산하는 계산기 =====
시작 숫자: 10
연산자 (+, -, *, /, 끝내려면 q): +
숫자: 5
현재 값: 15.0
연산자 (+, -, *, /, 끝내려면 q): *
숫자: 2
현재 값: 30.0
연산자 (+, -, *, /, 끝내려면 q): q
최종 결과: 30.0
```

### 연습 5. 결과를 깔끔하게 보여 주기

```kotlin
fun formatResult(x: Double): String {
    return if (x % 1.0 == 0.0) {
        x.toInt().toString()
    } else {
        "%.2f".format(x)
    }
}

fun main() {
    println(formatResult(36.0))       // 36
    println(formatResult(10.0 / 3))   // 3.33
    println(formatResult(2.5))        // 2.50
}
```

계산기의 `main`에서는 결과 출력 줄을 `println("결과: ${formatResult(a)} $op ${formatResult(b)} = ${formatResult(result)}")`로 바꾸면 돼요.

### 연습 6. 거듭제곱 `^` 추가하기

```kotlin
fun power(base: Double, exponent: Int): Double {
    var result = 1.0
    for (i in 1..exponent) {
        result *= base
    }
    return result
}

fun calculate(a: Double, op: String, b: Double): Double {
    return when (op) {
        "+" -> a + b
        "-" -> a - b
        "*" -> a * b
        "/" -> a / b
        "^" -> power(a, b.toInt())   // 새로 추가
        else -> 0.0
    }
}

fun main() {
    println(calculate(2.0, "^", 10.0))   // 1024.0
    println(calculate(3.0, "^", 2.0))    // 9.0
}
```

18장 연습 2의 `power`를 `Double`용으로 바꿔서 재사용했어요. `b`는 `Double`이라 `toInt()`로 바꿔서 넘겨요. (08장)
`readOperator`의 안내 문구와 연산자 검사에도 `^`를 추가하는 걸 잊지 마세요.

### 연습 7. 종료 입력을 너그럽게

```kotlin
fun wantsToQuit(answer: String) = answer.trim().lowercase() == "n"

fun main() {
    println(wantsToQuit("n"))     // true
    println(wantsToQuit(" N "))   // true
    println(wantsToQuit("y"))     // false
}
```

계산기의 `main`에서는 `if (readln() == "n")`을 `if (wantsToQuit(readln()))`으로 바꾸면 돼요.
`is...`처럼 질문 모양의 이름(`wantsToQuit`, 그만두고 싶은가?)을 지으면 `if`문이 문장처럼 읽혀요.
