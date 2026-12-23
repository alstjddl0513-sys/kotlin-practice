# Chapter 31. 예외 처리 (`try-catch`)

> 📱 **안드로이드 심화편**에 오신 걸 환영해요! 31~36장은 안드로이드 앱을 만들 때 자주 쓰는 코틀린 문법을 배우고, 37장부터 진짜 앱을 만들어요.

## 이번 장에서 배울 것

- 프로그램을 멈추게 하는 **예외**(exception)
- 예외를 잡아서 처리하는 `try-catch`
- 일부러 예외를 던지는 `throw`, 조건을 검사하는 `require`
- 빨간 에러 메시지(스택 트레이스) **읽는 법**과, 예외가 함수를 거슬러 올라가는 모습
- **나만의 예외** 클래스 만들기
- 반복문과 `try-catch`로 **될 때까지 다시 시도하기**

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

## 6. 예외는 함수를 거슬러 올라가요 (빨간 메시지 읽는 법)

예외가 난 함수에 `catch`가 없으면, 예외는 **그 함수를 부른 쪽으로** 올라가요. 끝까지 아무도 안 잡으면 프로그램이 멈춰요.

```kotlin
fun parseAge(text: String): Int {
    return text.toInt()
}

fun registerUser(name: String, ageText: String) {
    val age = parseAge(ageText)
    println("$name 님(${age}살) 가입 완료")
}

fun main() {
    registerUser("민수", "20")
    registerUser("영희", "스물")
}
```

이 코드를 `practice.kt`에 써서 실행하면 이렇게 나와요.

```
민수 님(20살) 가입 완료
Exception in thread "main" java.lang.NumberFormatException: For input string: "스물"
	at java.base/java.lang.NumberFormatException.forInputString(Unknown Source)
	at java.base/java.lang.Integer.parseInt(Unknown Source)
	at java.base/java.lang.Integer.parseInt(Unknown Source)
	at PracticeKt.parseAge(practice.kt:2)
	at PracticeKt.registerUser(practice.kt:6)
	at PracticeKt.main(practice.kt:12)
	at PracticeKt.main(practice.kt)
```

이 빨간 글자를 **스택 트레이스**라고 해요. 겁먹지 말고 이렇게 읽어요.

| 읽을 곳 | 알 수 있는 것 |
| --- | --- |
| 첫 줄 `NumberFormatException` | **무슨 종류**의 문제인지 |
| 첫 줄 `For input string: "스물"` | **왜** 문제인지 (메시지) |
| `at ...` 줄 중 **내 파일 이름**(`practice.kt`)이 처음 나오는 줄 | **어디서** 터졌는지 → 2번째 줄 `parseAge` |
| 그 아래 `at ...` 줄들 | 누가 불렀는지 → 6번째 줄 `registerUser` ← 12번째 줄 `main` |

`java.base/...`로 시작하는 줄은 코틀린과 자바 내부 코드라서 건너뛰면 돼요.

> 🌐 웹사이트의 **코드 실행** 탭에서는 파일 이름이 `practice.kt` 대신 `Main.kt`(`MainKt`)로 나와요. 결과 칸에 **몇 번째 줄에서 멈췄는지**도 함께 알려 주니, 그 줄을 누르면 에디터의 해당 줄로 이동해요.

### 위쪽에서 잡을 수도 있어요

예외가 올라가는 길 **어디에서든** 잡을 수 있어요. `main`에서 감싸 볼게요.

```kotlin
fun main() {
    try {
        registerUser("민수", "20")
        registerUser("영희", "스물")
        println("모두 가입 완료!")      // 실행 안 돼요
    } catch (e: NumberFormatException) {
        println("가입 실패: ${e.message}")
    }
}
```

실행 결과:

```
민수 님(20살) 가입 완료
가입 실패: For input string: "스물"
```

`parseAge`에서 생긴 예외가 `registerUser`를 지나 `main`의 `catch`까지 올라왔어요. 예외가 난 순간 `try`의 나머지 줄(`모두 가입 완료!`)은 건너뛰어요.

## 7. 나만의 예외 만들기

29장의 상속을 쓰면 **내 프로그램에 딱 맞는 이름**의 예외를 만들 수 있어요.

```kotlin
class NotEnoughMoneyException(message: String) : Exception(message)

fun buy(item: String, price: Int, money: Int): Int {
    if (money < price) {
        throw NotEnoughMoneyException("$item 사기에 ${price - money}원 부족해요.")
    }
    println("$item 구매 완료!")
    return money - price
}

fun main() {
    try {
        var money = 5000
        money = buy("김밥", 3000, money)
        money = buy("라면", 4000, money)
        println("남은 돈: $money")
    } catch (e: NotEnoughMoneyException) {
        println("구매 실패: ${e.message}")
    }
}
```

실행 결과:

```
김밥 구매 완료!
구매 실패: 라면 사기에 2000원 부족해요.
```

### 해석

- `: Exception(message)` → `Exception`을 부모로 물려받아요. 받은 메시지를 부모에게 넘겨서 `e.message`로 꺼낼 수 있어요.
- `Exception`은 원래 상속할 수 있게 열려 있어서 `open`을 신경 쓰지 않아도 돼요.
- `catch (e: NotEnoughMoneyException)`처럼 **이 문제만** 골라서 잡을 수 있어요. 이름만 봐도 무슨 문제인지 알 수 있어서 코드 읽기도 쉬워져요.
- 이름은 보통 `~Exception`으로 끝나게 지어요.

## 8. 될 때까지 다시 시도하기

`try-catch`를 반복문 안에 넣으면, 실패했을 때 **다시 시도**하게 만들 수 있어요.
사용자가 `"abc"`, `"12x"`, `"25"`를 차례로 입력했다고 생각해 볼게요.

```kotlin
val inputs = listOf("abc", "12x", "25")
var savedAge = 0

for (text in inputs) {
    try {
        savedAge = text.toInt()
        println("입력 성공: $savedAge")
        break
    } catch (e: NumberFormatException) {
        println("'$text'는 숫자가 아니에요. 다시 입력해 주세요.")
    }
}
```

실행 결과:

```
'abc'는 숫자가 아니에요. 다시 입력해 주세요.
'12x'는 숫자가 아니에요. 다시 입력해 주세요.
입력 성공: 25
```

### 해석

- `toInt()`가 성공하면 다음 줄로 가서 `break`로 반복을 끝내요.
- 실패하면 `catch`로 건너뛰어서 `break`가 실행되지 않아요. 그래서 다음 입력으로 넘어가요.

진짜로 입력을 받을 때는 `while (true)`를 써요.

```kotlin
fun readAge(): Int {
    while (true) {
        print("나이를 입력하세요: ")
        try {
            return readln().toInt()
        } catch (e: NumberFormatException) {
            println("숫자로 입력해 주세요!")
        }
    }
}
```

> 💡 숫자 바꾸기는 사실 `toIntOrNull()`(25장)로 하는 게 더 간단해요. 하지만 인터넷 요청처럼 **`OrNull` 버전이 없는 일**은 이 "반복문 + `try-catch`" 모양으로 다시 시도해요. 36장 코루틴에서 다시 만나요.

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
5. 빨간 메시지는 **첫 줄**(종류와 이유)과 **내 파일 이름이 처음 나오는 `at` 줄**(위치)부터 읽어요.
6. 잡지 않은 예외는 부른 쪽으로 올라가요. 올라가는 길 어디서든 잡을 수 있어요.
7. 나만의 예외: `class 이름Exception(message: String) : Exception(message)`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `catch (e) { }` | 예외 자료형을 적어야 해요. → `catch (e: Exception)` |
| `catch`를 `Exception` 먼저, 구체적인 것 나중에 | 위에서부터 검사해서 `Exception`이 다 잡아 버려요. 구체적인 것을 먼저! |
| try 안에서 만든 변수를 밖에서 사용 | 19장 스코프처럼 try 중괄호 안에서만 살아요. try 식을 쓰세요. |
| `throw "에러"` | 문자열이 아니라 예외 객체를 던져요. → `throw IllegalArgumentException("에러")` |
| 스택 트레이스의 `java.base/...` 줄만 보고 포기 | 내 파일 이름(`practice.kt:줄번호`)이 나오는 줄을 찾으세요. 거기가 내 코드예요. |
| `class MyException : Exception` | 부모 생성자를 불러야 해요. → `class MyException(message: String) : Exception(message)` |
| 다시 시도하는 반복문에서 `break`를 `try` 밖에 둠 | 실패해도 `break`가 실행돼서 한 번만 시도하고 끝나요. 성공한 줄 바로 다음(`try` 안)에 두세요. |
| `catch (e: IllegalArgumentException)`를 `NumberFormatException`보다 먼저 | `NumberFormatException`은 `IllegalArgumentException`의 자식이라 위에서 다 잡혀 버려요. |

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

### 연습 5. 나만의 예외로 점수 검사하기

```kotlin
class InvalidScoreException(message: String) : Exception(message)

fun checkScore(score: Int) {
    if (score !in 0..100) {
        throw InvalidScoreException("점수는 0~100 사이여야 해요: $score")
    }
    println("${score}점 저장 완료")
}

fun main() {
    val scores = listOf(85, 120, -3, 70)
    for (score in scores) {
        try {
            checkScore(score)
        } catch (e: InvalidScoreException) {
            println("저장 실패 → ${e.message}")
        }
    }
}
```

실행 결과:

```
85점 저장 완료
저장 실패 → 점수는 0~100 사이여야 해요: 120
저장 실패 → 점수는 0~100 사이여야 해요: -3
70점 저장 완료
```

`try-catch`가 반복문 **안**에 있어서, 하나가 실패해도 다음 점수로 계속 넘어가요.

### 연습 6. 예외가 올라가는 순서 예측하기

```kotlin
fun step3() {
    println("step3 시작")
    throw Exception("step3에서 문제 발생")
}

fun step2() {
    println("step2 시작")
    step3()
    println("step2 끝")
}

fun step1() {
    println("step1 시작")
    try {
        step2()
    } catch (e: Exception) {
        println("step1에서 잡음: ${e.message}")
    }
    println("step1 끝")
}

fun main() {
    step1()
    println("main 끝")
}
```

실행 결과:

```
step1 시작
step2 시작
step3 시작
step1에서 잡음: step3에서 문제 발생
step1 끝
main 끝
```

`step3`에서 던진 예외는 `catch`가 없는 `step2`를 지나 `step1`의 `catch`에서 잡혀요.
그래서 `step2 끝`은 **출력되지 않아요.** 잡은 뒤에는 `step1`의 다음 줄부터 평소처럼 이어져요.

### 연습 7. (도전) 올바른 양수를 입력할 때까지 묻기

```kotlin
fun readPositiveNumber(): Int {
    while (true) {
        print("양수를 입력하세요: ")
        try {
            val number = readln().toInt()
            require(number > 0) { "0보다 큰 수를 입력해 주세요. (입력: $number)" }
            return number
        } catch (e: NumberFormatException) {
            println("숫자가 아니에요!")
        } catch (e: IllegalArgumentException) {
            println(e.message)
        }
    }
}

fun main() {
    val n = readPositiveNumber()
    println("입력한 수: $n")
}
```

실행 예시:

```
양수를 입력하세요: 열
숫자가 아니에요!
양수를 입력하세요: -4
0보다 큰 수를 입력해 주세요. (입력: -4)
양수를 입력하세요: 7
입력한 수: 7
```

`NumberFormatException`은 `IllegalArgumentException`의 **자식**이에요. 그래서 `NumberFormatException`을 **먼저** 잡아야 "숫자가 아니에요!"가 나와요. 순서를 바꾸면 `"열"`을 입력해도 `IllegalArgumentException` 쪽에서 잡혀 버려요.
