# Chapter 31. 예외 처리 (`try-catch`)

> 📱 **안드로이드 심화편**에 오신 걸 환영해요! 31~36장은 안드로이드 앱을 만들 때 꼭 쓰는 코틀린 문법을 배우고, 37장부터 진짜 앱을 만들어요.

## 이번 장에서 배울 것

- 프로그램을 멈추게 하는 **예외**(exception)
- 예외를 잡아서 처리하는 `try-catch`
- 일부러 예외를 던지는 `throw`, 조건을 검사하는 `require`

## 예외란?

지금까지 이런 상황에서 프로그램이 빨간 글자를 내며 **멈췄어요.**

```kotlin
"abc".toInt()            // NumberFormatException      숫자가 아닌 걸 바꾸려 함
10 / 0                   // ArithmeticException        0으로 나눔
listOf(1, 2, 3)[5]       // IndexOutOfBoundsException  없는 번호
```

이렇게 **실행 중에 생기는 문제**를 **예외**라고 해요.
앱에서 예외를 처리하지 않으면 화면이 꺼지면서 "앱이 중지되었습니다"가 떠요. 😱

25장에서는 `toIntOrNull()`로 피해 갔지만, 모든 상황에 `OrNull` 함수가 있는 건 아니에요.
예를 들어 인터넷이 끊겼을 때, 파일이 없을 때는 **예외를 잡아서** 처리해야 해요.

## 1. `try-catch`: 예외 잡기

```kotlin
try {
    val number = "abc".toInt()
    println("숫자: $number")
} catch (e: Exception) {
    println("문제가 생겼어요: ${e.message}")
}
println("프로그램은 계속 실행돼요!")
```

실행 결과:

```
문제가 생겼어요: For input string: "abc"
프로그램은 계속 실행돼요!
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `try { ... }` | "일단 **시도**해 봐"예요. 예외가 생길 수 있는 코드를 넣어요. |
| `catch (e: Exception) { ... }` | try 안에서 예외가 생기면 **여기로 와요**. 예외 정보가 `e`에 담겨요. |
| `e.message` | 예외에 담긴 설명 메시지예요. |

### 실행 흐름

1. `try` 안을 위에서부터 실행해요.
2. `"abc".toInt()`에서 예외 발생! → **나머지 try 코드는 건너뛰고** `catch`로 점프해요. (`println("숫자: ...")`는 실행 안 됨)
3. `catch` 안을 실행하고, try-catch **다음 줄로** 계속 가요.

예외가 **안 생기면** `catch`는 통째로 건너뛰어요.

## 2. 예외 종류별로 따로 잡기

```kotlin
fun divide(aText: String, bText: String) {
    try {
        val a = aText.toInt()
        val b = bText.toInt()
        println("결과: ${a / b}")
    } catch (e: NumberFormatException) {
        println("숫자를 입력해 주세요.")
    } catch (e: ArithmeticException) {
        println("0으로 나눌 수 없어요.")
    }
}

fun main() {
    divide("10", "2")     // 결과: 5
    divide("10", "abc")   // 숫자를 입력해 주세요.
    divide("10", "0")     // 0으로 나눌 수 없어요.
}
```

`catch`를 여러 개 쓰면 예외 종류에 맞는 곳으로 가요.
`Exception`은 **모든 예외**를 뜻해서, 종류를 가리지 않고 다 잡아요.

| 예외 이름 | 언제 생기나 |
| --- | --- |
| `NumberFormatException` | 숫자가 아닌 문자열을 숫자로 바꿀 때 |
| `ArithmeticException` | 정수를 0으로 나눌 때 |
| `IndexOutOfBoundsException` | 리스트에 없는 번호를 쓸 때 |
| `NullPointerException` | `!!`를 썼는데 null일 때 |
| `IllegalArgumentException` | 잘못된 값이 들어왔을 때 (직접 던질 때 많이 써요) |
| `Exception` | 위의 모든 예외를 포함하는 가장 넓은 이름 |

## 3. `finally`: 무슨 일이 있어도 실행

```kotlin
try {
    println("파일을 열었어요.")
    val x = 10 / 0
} catch (e: ArithmeticException) {
    println("계산 실패!")
} finally {
    println("파일을 닫았어요.")   // 예외가 있든 없든 항상 실행
}
```

실행 결과:

```
파일을 열었어요.
계산 실패!
파일을 닫았어요.
```

"꼭 정리해야 하는 일"(파일 닫기, 로딩 표시 끄기)을 `finally`에 넣어요.

## 4. `try`도 값이 될 수 있어요

11장의 `if` 식처럼, `try`의 결과를 변수에 바로 넣을 수 있어요.

```kotlin
val input = "abc"
val number = try {
    input.toInt()       // 성공하면 이 값
} catch (e: NumberFormatException) {
    0                   // 실패하면 이 값
}
println(number)   // 0
```

## 5. `throw`: 예외를 직접 던지기

내가 만든 함수에 **잘못된 값**이 들어오면, 일부러 예외를 던져서 알릴 수 있어요.

```kotlin
fun setAge(age: Int) {
    if (age < 0) {
        throw IllegalArgumentException("나이는 0 이상이어야 해요: $age")
    }
    println("나이를 ${age}살로 정했어요.")
}

fun main() {
    try {
        setAge(20)    // 나이를 20살로 정했어요.
        setAge(-5)    // 예외 발생!
    } catch (e: IllegalArgumentException) {
        println("오류: ${e.message}")   // 오류: 나이는 0 이상이어야 해요: -5
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `throw` | 예외를 **던져요**. 함수가 즉시 멈추고, 호출한 쪽의 `catch`로 가요. |
| `IllegalArgumentException("메시지")` | "잘못된 인자"라는 예외를 메시지와 함께 만들어요. |

### `require`: 짧게 쓰는 검사

```kotlin
fun setAge(age: Int) {
    require(age >= 0) { "나이는 0 이상이어야 해요: $age" }
    println("나이를 ${age}살로 정했어요.")
}
```

`require(조건) { 메시지 }`는 조건이 **거짓이면** `IllegalArgumentException`을 던져요. 위의 `if` + `throw`와 같은 뜻이에요.

## 예외 처리, 언제 쓸까?

| 상황 | 추천 |
| --- | --- |
| 문자열 → 숫자 | `toIntOrNull()` (25장)이 더 간단해요 |
| 인터넷 요청, 파일 읽기 (안드로이드에서 자주) | `try-catch` |
| 내 함수에 잘못된 값이 들어옴 | `require` 또는 `throw` |

> ⚠️ 모든 코드를 `try-catch`로 감싸는 건 좋지 않아요. 실수가 숨겨져서 오히려 버그를 찾기 어려워져요.
> **실패할 수 있다고 예상되는 곳**에만 쓰세요.

## 꼭 기억할 것

1. `try { 시도 } catch (e: 예외종류) { 실패 시 }` — 예외가 나도 프로그램이 계속돼요.
2. `finally { }`는 무조건 실행돼요.
3. `val x = try { ... } catch (...) { 기본값 }`처럼 값으로 쓸 수 있어요.
4. `throw 예외("메시지")`, `require(조건) { "메시지" }`로 직접 알릴 수 있어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `catch (e) { }` | 예외 자료형을 적어야 해요. → `catch (e: Exception)` |
| `catch`를 `Exception` 먼저, 구체적인 것 나중에 | 위에서부터 검사해서 `Exception`이 다 잡아 버려요. 구체적인 것을 먼저! |
| try 안에서 만든 변수를 밖에서 사용 | 19장 스코프처럼 try 중괄호 안에서만 살아요. try 식을 쓰세요. |
| `throw "에러"` | 문자열이 아니라 예외 객체를 던져요. → `throw IllegalArgumentException("에러")` |

## 연습 문제 정답

### 연습 1. 안전한 나누기 함수

```kotlin
fun safeDivide(a: Int, b: Int): Int? {
    return try {
        a / b
    } catch (e: ArithmeticException) {
        println("0으로 나눌 수 없어요.")
        null
    }
}

fun main() {
    println(safeDivide(10, 2))   // 5
    println(safeDivide(10, 0))   // 0으로 나눌 수 없어요. → null
}
```

### 연습 2. 리스트에서 안전하게 꺼내기

```kotlin
val fruits = listOf("사과", "바나나", "포도")
val index = 5
val fruit = try {
    fruits[index]
} catch (e: IndexOutOfBoundsException) {
    "없음"
}
println(fruit)   // 없음
```

### 연습 3. 은행 출금에 `require` 쓰기

```kotlin
class BankAccount(var balance: Int) {
    fun withdraw(amount: Int) {
        require(amount > 0) { "출금액은 0보다 커야 해요." }
        require(amount <= balance) { "잔액이 부족해요. (잔액: $balance)" }
        balance -= amount
        println("${amount}원 출금 → 잔액 ${balance}원")
    }
}

fun main() {
    val account = BankAccount(10000)
    val requests = listOf(3000, -500, 50000)
    for (amount in requests) {
        try {
            account.withdraw(amount)
        } catch (e: IllegalArgumentException) {
            println("출금 실패: ${e.message}")
        }
    }
}
```

실행 결과:

```
3000원 출금 → 잔액 7000원
출금 실패: 출금액은 0보다 커야 해요.
출금 실패: 잔액이 부족해요. (잔액: 7000)
```

### 연습 4. `finally`로 정리하기

```kotlin
fun loadData(shouldFail: Boolean) {
    println("로딩 시작...")
    try {
        if (shouldFail) {
            throw Exception("서버 응답 없음")
        }
        println("데이터를 불러왔어요!")
    } catch (e: Exception) {
        println("실패: ${e.message}")
    } finally {
        println("로딩 표시를 껐어요.")
    }
}

fun main() {
    loadData(false)
    println()
    loadData(true)
}
```

안드로이드 앱에서 정말 자주 쓰는 모양이에요. 성공하든 실패하든 빙글빙글 도는 로딩 표시는 꺼야 하니까요.
