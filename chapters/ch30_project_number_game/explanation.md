# Chapter 30. 기초편 마무리 프로젝트: 숫자 맞추기 게임

## 이번 장에서 할 것

드디어 기초편(1~30장)의 마지막 장이에요! 지금까지 배운 것을 모두 써서 **숫자 맞추기 게임**을 만들어요.

| 쓰는 것 | 배운 장 |
| --- | --- |
| `when`, `if` | 10~12장 |
| `while (true)`, `continue`, `break` | 14~15장 |
| 함수, 반환값 | 16~19장 |
| `MutableList`, `joinToString` | 22~23장 |
| `toIntOrNull()`, `Int?` | 25장 |
| 범위 `in 1..100` | 13장 |
| `trim()`, `lowercase()`, `"%.1f".format()` | 5·6·7장 (더 다듬기에서 사용) |

## 게임 규칙

1. 컴퓨터가 1~100 사이의 숫자 하나를 몰래 정해요.
2. 사용자가 숫자를 입력하면 컴퓨터가 **UP**(더 큰 수) 또는 **DOWN**(더 작은 수)으로 힌트를 줘요.
3. 맞힐 때까지 반복하고, 몇 번 만에 맞혔는지 알려 줘요.
4. 여러 판을 할 수 있고, **최고 기록**(가장 적은 시도 횟수)을 기억해요.

## 완성하면 이렇게 동작해요

```
===== 숫자 맞추기 게임 =====
1~100 사이 숫자를 맞혀 보세요: 50
UP!
1~100 사이 숫자를 맞혀 보세요: 오십
숫자를 입력해 주세요!
1~100 사이 숫자를 맞혀 보세요: 75
DOWN!
1~100 사이 숫자를 맞혀 보세요: 200
1부터 100 사이로 입력해 주세요!
1~100 사이 숫자를 맞혀 보세요: 63
정답! 3번 만에 맞혔어요.
입력한 숫자들: 50 → 75 → 63
최고 기록 달성!
최고 기록: 3번
한 판 더? (y/n): n
게임을 종료합니다. 고마워요!
```

## 새로 배우는 것: 랜덤 숫자

```kotlin
val answer = (1..100).random()
```

`(1..100).random()`은 1부터 100 사이의 숫자 **하나를 무작위로** 골라 줘요. 실행할 때마다 달라져요.

## 프로그램 설계하기

| 함수 | 하는 일 |
| --- | --- |
| `readGuess()` | 올바른 숫자(1~100)를 입력할 때까지 묻고, 그 숫자를 돌려줘요. |
| `playOneGame()` | 한 판을 진행하고, **몇 번 만에 맞혔는지** 돌려줘요. |
| `main()` | 여러 판을 반복하고, 최고 기록을 관리해요. |

## 단계 1. 안전하게 숫자 입력받기

```kotlin
fun readGuess(): Int {
    while (true) {
        print("1~100 사이 숫자를 맞혀 보세요: ")
        val guess = readln().toIntOrNull()

        if (guess == null) {
            println("숫자를 입력해 주세요!")
            continue
        }
        if (guess !in 1..100) {
            println("1부터 100 사이로 입력해 주세요!")
            continue
        }
        return guess
    }
}
```

### 해석

- `readln().toIntOrNull()` → 숫자가 아니면 `null` (25장)
- `guess == null`이면 안내하고 `continue`로 **다시 물어봐요.**
- `guess !in 1..100` → `!in`은 "범위 **안에 없으면**"이에요. (`in`의 반대)
- 두 검사를 모두 통과해야 `return guess`로 숫자를 돌려주고 함수가 끝나요.

> 💡 첫 번째 `if`를 통과한 뒤에는 코틀린이 `guess`가 null이 아니라는 걸 알아요. 그래서 `guess !in 1..100`을 그냥 쓸 수 있어요. (25장의 스마트 캐스트)

## 단계 2. 한 판 진행하기

```kotlin
fun playOneGame(): Int {
    val answer = (1..100).random()
    val guesses = mutableListOf<Int>()

    while (true) {
        val guess = readGuess()
        guesses.add(guess)

        when {
            guess < answer -> println("UP!")
            guess > answer -> println("DOWN!")
            else -> {
                println("정답! ${guesses.size}번 만에 맞혔어요.")
                println("입력한 숫자들: ${guesses.joinToString(" → ")}")
                return guesses.size
            }
        }
    }
}
```

### 해석

- `answer` → 이번 판의 정답을 무작위로 정해요.
- `guesses` → 입력한 숫자를 모두 기록해요. 시도 횟수는 `guesses.size`로 알 수 있어요.
- `when { }` → 괄호 없는 `when`(12장)으로 크다/작다/같다를 나눠요.
- 정답이면 `return guesses.size`로 **시도 횟수를 돌려주면서** 함수가 끝나요. `return`은 `while (true)`도 함께 끝내요.

## 단계 3. 여러 판 반복과 최고 기록

```kotlin
fun main() {
    println("===== 숫자 맞추기 게임 =====")
    var bestRecord: Int? = null

    while (true) {
        val attempts = playOneGame()

        if (bestRecord == null || attempts < bestRecord) {
            bestRecord = attempts
            println("최고 기록 달성!")
        }
        println("최고 기록: ${bestRecord}번")

        print("한 판 더? (y/n): ")
        if (readln() != "y") {
            println("게임을 종료합니다. 고마워요!")
            break
        }
    }
}
```

### 해석

- `var bestRecord: Int? = null` → 처음에는 기록이 **없으니까** `null`로 시작해요. 그래서 `Int?`예요.
- `bestRecord == null || attempts < bestRecord`
  - 첫 판이면(`null`) → 무조건 최고 기록
  - 아니면 → 이번 시도 횟수가 더 적을 때만 최고 기록
  - `||`는 왼쪽이 `true`면 오른쪽을 **검사하지 않아요.** 그래서 null과 비교하는 일이 생기지 않아요.
- `y`가 아닌 걸 입력하면 `break`로 게임을 끝내요.

## 전체 코드

```kotlin
fun readGuess(): Int {
    while (true) {
        print("1~100 사이 숫자를 맞혀 보세요: ")
        val guess = readln().toIntOrNull()

        if (guess == null) {
            println("숫자를 입력해 주세요!")
            continue
        }
        if (guess !in 1..100) {
            println("1부터 100 사이로 입력해 주세요!")
            continue
        }
        return guess
    }
}

fun playOneGame(): Int {
    val answer = (1..100).random()
    val guesses = mutableListOf<Int>()

    while (true) {
        val guess = readGuess()
        guesses.add(guess)

        when {
            guess < answer -> println("UP!")
            guess > answer -> println("DOWN!")
            else -> {
                println("정답! ${guesses.size}번 만에 맞혔어요.")
                println("입력한 숫자들: ${guesses.joinToString(" → ")}")
                return guesses.size
            }
        }
    }
}

fun main() {
    println("===== 숫자 맞추기 게임 =====")
    var bestRecord: Int? = null

    while (true) {
        val attempts = playOneGame()

        if (bestRecord == null || attempts < bestRecord) {
            bestRecord = attempts
            println("최고 기록 달성!")
        }
        println("최고 기록: ${bestRecord}번")

        print("한 판 더? (y/n): ")
        if (readln() != "y") {
            println("게임을 종료합니다. 고마워요!")
            break
        }
    }
}
```

> 💡 **필승 전략**: 항상 남은 범위의 가운데를 고르면(50 → 25 또는 75 → ...) **최대 7번** 안에 반드시 맞힐 수 있어요.
> 매번 후보가 절반으로 줄어들기 때문이에요. 이 방법을 **이진 탐색**이라고 하고, 프로그래밍에서 아주 유명한 기법이에요.

## 더 다듬기 1. y/n 질문을 똑똑하게 받기

지금은 `한 판 더? (y/n):`에 `Y`나 `yes`, ` y`(앞에 공백)를 입력하면 게임이 끝나 버려요. `"y"`와 **정확히 같을 때만** 계속하니까요.
단계 1의 `readGuess()`처럼, **올바른 답이 나올 때까지 다시 묻는** 함수를 만들어요.

```kotlin
fun readYesNo(question: String): Boolean {
    while (true) {
        print("$question (y/n): ")
        when (readln().trim().lowercase()) {
            "y", "yes" -> return true
            "n", "no" -> return false
            else -> println("y 또는 n 으로 답해 주세요!")
        }
    }
}
```

### 해석

- `trim()`으로 앞뒤 공백을 지우고, `lowercase()`로 소문자로 바꾼 뒤 비교해요. 그래서 `" Y "`도 `"y"`가 돼요.
- `when`의 `"y", "yes" ->`처럼 쉼표로 여러 값을 한 번에 검사할 수 있어요. (12장)
- 엉뚱한 답이면 안내만 하고 `while`이 다시 돌아요.
- 질문 글자를 매개변수로 받아서 **어떤 y/n 질문에도** 다시 쓸 수 있어요.

`main`에서는 이렇게 바꿔 쓰면 돼요.

```kotlin
if (!readYesNo("한 판 더?")) {
    println("게임을 종료합니다. 고마워요!")
    break
}
```

## 더 다듬기 2. 기록 통계 보여 주기

판마다 시도 횟수를 리스트에 모아 두면, 게임이 끝날 때 통계를 보여 줄 수 있어요.

```kotlin
fun showStats(records: List<Int>) {
    if (records.isEmpty()) {
        println("아직 기록이 없어요.")
        return
    }
    println("===== 오늘의 기록 =====")
    println("플레이한 판 수: ${records.size}판")
    println("평균 시도 횟수: ${"%.1f".format(records.average())}번")
    println("최고 기록: ${records.min()}번")
}
```

`showStats(listOf(7, 5, 9))`를 실행하면:

```
===== 오늘의 기록 =====
플레이한 판 수: 3판
평균 시도 횟수: 7.0번
최고 기록: 5번
```

### 해석

- 빈 리스트에 `min()`을 하면 예외가 나서 프로그램이 멈춰요. 그래서 맨 앞에서 `isEmpty()`로 먼저 막았어요.
- `records.min()`이 가장 작은 값, 즉 **최고 기록**이에요. 이 리스트가 있으면 `bestRecord` 변수를 따로 관리하지 않아도 돼요.

## 더 다듬기 3. 판단하는 부분을 따로 떼서 시험하기

랜덤 숫자를 쓰는 게임은 시험하기가 어려워요. 정답을 모르니 "UP이 제대로 나오나?"를 확인하려면 몇 번이고 플레이해야 하죠.
그래서 **입력도 랜덤도 없는 "판단" 부분만** 함수로 떼어 내면 좋아요.

```kotlin
fun judge(guess: Int, answer: Int): String {
    return when {
        guess < answer -> "UP!"
        guess > answer -> "DOWN!"
        else -> "정답!"
    }
}

fun main() {
    println(judge(30, 50))   // UP!
    println(judge(70, 50))   // DOWN!
    println(judge(50, 50))   // 정답!
}
```

### 해석

- 정답을 **내가 정해서** 넣을 수 있으니, 결과가 맞는지 바로 확인할 수 있어요.
- `playOneGame`의 `when`도 `println(judge(guess, answer))`로 바꾸면, 게임과 시험이 **같은 함수**를 쓰게 돼요.
- 이렇게 "입력/출력"과 "계산/판단"을 나눠 두면, 계산 부분만 따로 자동으로 시험(테스트)하기 쉬워져요.

> 💡 정답까지 정해서 게임 전체를 시험하고 싶다면 18장의 기본값을 써요.
> `fun playOneGame(answer: Int = (1..100).random())` → 평소엔 `playOneGame()`, 시험할 땐 `playOneGame(37)`

## 🎓 졸업 체크리스트

이 게임을 **보지 않고** 혼자 만들 수 있다면 코틀린 기초를 뗀 거예요!

- [ ] 잘못된 입력에도 멈추지 않는 입력 함수를 만들 수 있다. (`toIntOrNull`, `while`, `continue`)
- [ ] `when`으로 여러 경우를 나눌 수 있다.
- [ ] 리스트에 값을 모으고 출력할 수 있다.
- [ ] 값을 돌려주는 함수를 만들고, 그 값을 받아 쓸 수 있다.
- [ ] `null`로 "아직 값이 없음"을 표현하고 안전하게 다룰 수 있다.
- [ ] 같은 일을 하는 입력 코드를 매개변수가 있는 함수(`readYesNo`)로 묶어 다시 쓸 수 있다.
- [ ] 빈 리스트처럼 문제가 될 경우를 먼저 막고(`isEmpty()` + `return`) 계산할 수 있다.
- [ ] 랜덤이나 입력이 없는 판단 함수(`judge`)를 따로 만들어 직접 시험해 볼 수 있다.

## 다음엔 무엇을 공부할까?

30장까지 끝낸 걸 축하해요! 이 교재는 여기서 끝이 아니에요. 바로 이어서 공부할 수 있어요.

| 구간 | 배우는 것 |
| --- | --- |
| **31~36장 (심화)** | 예외 처리(`try-catch`), enum·sealed, 확장 함수, object, 코루틴 |
| **37~44장 (안드로이드)** | Jetpack Compose로 화면 만들기 → 할 일 앱 완성 |

안드로이드 앱을 만들고 싶다면 31장부터 차례로 이어 가면 돼요. 다른 길을 생각하고 있다면 이런 것들도 있어요.

| 목표 | 이 교재 다음에 배울 것 |
| --- | --- |
| 백엔드(서버) 개발 | 제네릭, 파일 다루기, Spring Boot |
| 코딩 테스트 | 문자열·리스트 활용, 정렬, 완전 탐색, 이진 탐색 |

## 연습 문제 정답

### 연습 1. 난이도 선택하기

`readGuess`와 `playOneGame`이 최댓값 `max`를 매개변수로 받게 바꿔요.

```kotlin
fun readGuess(max: Int): Int {
    while (true) {
        print("1~$max 사이 숫자를 맞혀 보세요: ")
        val guess = readln().toIntOrNull()
        if (guess == null) {
            println("숫자를 입력해 주세요!")
            continue
        }
        if (guess !in 1..max) {
            println("1부터 $max 사이로 입력해 주세요!")
            continue
        }
        return guess
    }
}

fun playOneGame(max: Int): Int {
    val answer = (1..max).random()
    var count = 0
    while (true) {
        val guess = readGuess(max)
        count++
        when {
            guess < answer -> println("UP!")
            guess > answer -> println("DOWN!")
            else -> {
                println("정답! ${count}번 만에 맞혔어요.")
                return count
            }
        }
    }
}

fun main() {
    print("난이도 (1: 쉬움, 2: 보통, 3: 어려움): ")
    val max = when (readln()) {
        "1" -> 50
        "3" -> 1000
        else -> 100
    }
    playOneGame(max)
}
```

### 연습 2. 기회는 10번까지

```kotlin
fun playOneGame(): Int? {
    val answer = (1..100).random()
    val maxTries = 10

    for (tryNumber in 1..maxTries) {
        println("[${tryNumber}/${maxTries}번째 기회]")
        val guess = readGuess()
        when {
            guess < answer -> println("UP!")
            guess > answer -> println("DOWN!")
            else -> {
                println("정답! ${tryNumber}번 만에 맞혔어요.")
                return tryNumber
            }
        }
    }

    println("게임 오버! 정답은 ${answer}였어요.")
    return null
}

fun main() {
    val result = playOneGame()
    if (result == null) {
        println("다음엔 꼭 맞혀 봐요!")
    }
}
```

해석 포인트:
- 횟수가 정해져 있으니 `while` 대신 `for (tryNumber in 1..10)`을 썼어요.
- 실패하면 시도 횟수가 없으니 `null`을 돌려줘요. 그래서 반환 자료형이 `Int?`예요.

### 연습 3. 가까우면 힌트 주기

```kotlin
fun hint(guess: Int, answer: Int): String {
    val diff = if (guess > answer) guess - answer else answer - guess
    val direction = if (guess < answer) "UP!" else "DOWN!"
    return if (diff <= 5) "$direction (거의 다 왔어요!)" else direction
}

fun main() {
    println(hint(48, 50))   // UP! (거의 다 왔어요!)
    println(hint(20, 50))   // UP!
    println(hint(90, 50))   // DOWN!
}
```

`playOneGame`의 `when`에서 `println("UP!")`, `println("DOWN!")` 대신 `println(hint(guess, answer))`를 쓰면 돼요.

### 연습 4. (도전) 이름별 기록과 순위표

```kotlin
data class GameRecord(val name: String, val attempts: Int)

fun printRanking(records: List<GameRecord>) {
    println("===== 순위표 =====")
    val sorted = records.sortedBy { it.attempts }
    for (i in sorted.indices) {
        println("${i + 1}위: ${sorted[i].name} - ${sorted[i].attempts}번")
    }
}

fun main() {
    val records = mutableListOf<GameRecord>()

    while (true) {
        print("플레이어 이름: ")
        val name = readln()
        val attempts = playOneGame()
        records.add(GameRecord(name, attempts))
        printRanking(records)

        print("다른 사람도 할까요? (y/n): ")
        if (readln() != "y") {
            break
        }
    }
}
```

29장의 `data class`와 27장의 `sortedBy`를 함께 썼어요. `playOneGame()`은 본문의 함수를 그대로 써요.

### 연습 5. `readYesNo`로 바꾸기

`main`의 `print("한 판 더? (y/n): ")`와 `if (readln() != "y")` 두 줄을 이렇게 바꿔요.

```kotlin
if (!readYesNo("한 판 더?")) {
    println("게임을 종료합니다. 고마워요!")
    break
}
```

실행 예시:

```
한 판 더? (y/n): 응
y 또는 n 으로 답해 주세요!
한 판 더? (y/n):  Y
1~100 사이 숫자를 맞혀 보세요:
```

`readYesNo`가 `true`(계속)를 돌려주면 `!`로 뒤집혀서 `false`가 되니까 `break`하지 않아요.

### 연습 6. 기록을 모아서 마지막에 통계 보여 주기

```kotlin
fun main() {
    println("===== 숫자 맞추기 게임 =====")
    val records = mutableListOf<Int>()

    while (true) {
        val attempts = playOneGame()
        records.add(attempts)

        if (attempts == records.min()) {
            println("최고 기록 달성!")
        }

        if (!readYesNo("한 판 더?")) {
            break
        }
    }

    showStats(records)
    println("게임을 종료합니다. 고마워요!")
}
```

`records`에 방금 기록을 넣은 뒤라서, 이번 기록이 리스트의 최솟값과 같으면 최고 기록이에요. `bestRecord` 변수가 없어도 돼요.
`playOneGame()`, `readYesNo()`, `showStats()`는 본문의 함수를 그대로 써요.

### 연습 7. (도전) 컴퓨터가 맞히는 모드

```kotlin
fun autoPlay(answer: Int) {
    var low = 1
    var high = 100
    var count = 0

    while (true) {
        val guess = (low + high) / 2
        count++
        val result = judge(guess, answer)
        println("컴퓨터: $guess → $result")

        when (result) {
            "UP!" -> low = guess + 1
            "DOWN!" -> high = guess - 1
            else -> {
                println("${count}번 만에 맞혔어요!")
                return
            }
        }
    }
}

fun main() {
    autoPlay(77)
}
```

실행 결과:

```
컴퓨터: 50 → UP!
컴퓨터: 75 → UP!
컴퓨터: 88 → DOWN!
컴퓨터: 81 → DOWN!
컴퓨터: 78 → DOWN!
컴퓨터: 76 → UP!
컴퓨터: 77 → 정답!
7번 만에 맞혔어요!
```

본문 "전체 코드" 바로 아래에서 소개한 **이진 탐색**이에요. 후보 범위 `low..high`의 가운데를 고르고, UP이면 아래쪽 절반을, DOWN이면 위쪽 절반을 버려요.
`judge`를 따로 만들어 둔 덕분에 사람이 입력하지 않아도 게임 규칙을 그대로 쓸 수 있어요.

> 연습장에서는 따라 쓰기 6에서 이미 `judge`를 만들었으니 `autoPlay`만 새로 만드세요.
