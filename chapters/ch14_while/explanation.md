# Chapter 14. `while`과 `do-while`

## 이번 장에서 배울 것

- 조건이 참인 **동안** 반복하는 `while`
- 일단 한 번 실행하고 반복하는 `do-while`
- 끝나지 않는 반복(무한 루프)을 조심하는 법
- "몇 번 만에 목표에 닿을까?" 문제 풀기
- `for`를 `while`로 바꿔 보기, 참/거짓 변수(깃발)로 반복 끝내기

## `for`와 `while`의 차이

| | `for` | `while` |
| --- | --- | --- |
| 언제 쓰나? | 반복할 **횟수**를 알 때 | 언제 끝날지 **모를** 때 |
| 예 | 1부터 10까지, 구구단 9줄 | 비밀번호를 맞힐 때까지, 돈이 다 떨어질 때까지 |

## 1. `while`

```kotlin
var count = 1

while (count <= 3) {
    println("${count}번째 반복")
    count++
}
println("끝")
```

실행 결과:

```
1번째 반복
2번째 반복
3번째 반복
끝
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `while` | "~하는 동안"이에요. |
| `(count <= 3)` | 이 조건이 **참인 동안** 중괄호 안을 반복해요. |
| `count++` | `count`를 1씩 늘려요. 이게 없으면 조건이 계속 참이라 **영원히** 반복돼요! |

### 실행 순서 따라가기

| 단계 | `count` | 조건 `count <= 3` | 하는 일 |
| --- | --- | --- | --- |
| 1 | 1 | true | 출력 후 count → 2 |
| 2 | 2 | true | 출력 후 count → 3 |
| 3 | 3 | true | 출력 후 count → 4 |
| 4 | 4 | **false** | 반복 끝, "끝" 출력 |

**중괄호 안을 실행하기 전에 매번 조건을 검사해요.**

## ⚠️ 무한 루프 조심!

```kotlin
var n = 1
while (n <= 3) {
    println(n)
    // n++ 를 깜빡했어요!
}
```

`n`이 계속 1이라서 조건이 영원히 참이에요. 1이 끝없이 출력돼요.

> 💡 프로그램이 멈추지 않으면 터미널에서 **`Ctrl + C`** 를 누르면 강제로 끝낼 수 있어요. (Mac에서도 `⌘`가 아니라 `Ctrl`이에요)
> 웹사이트의 **코드 실행** 탭에서는 10초가 지나면 **시간 초과**로 저절로 멈춰요.

## 2. 언제 끝날지 모를 때 쓰는 `while`

돈이 다 떨어질 때까지 3000원짜리 간식 사 먹기:

```kotlin
var money = 10000
var snackCount = 0

while (money >= 3000) {
    money -= 3000
    snackCount++
}
println("간식 ${snackCount}개를 샀고, ${money}원이 남았어요.")
// 간식 3개를 샀고, 1000원이 남았어요.
```

몇 번 반복할지는 처음 돈이 얼마냐에 따라 달라져요. 이럴 때 `while`이 딱이에요.

## 3. `do-while`: 일단 한 번은 실행

```kotlin
var input: String

do {
    print("비밀번호를 입력하세요: ")
    input = readln()
} while (input != "1234")

println("로그인 성공!")
```

실행 화면:

```
비밀번호를 입력하세요: 0000
비밀번호를 입력하세요: 1111
비밀번호를 입력하세요: 1234
로그인 성공!
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `do { ... }` | 일단 중괄호 안을 **먼저 한 번** 실행해요. |
| `while (조건)` | 실행한 **다음에** 조건을 검사해요. 참이면 다시 `do`로 돌아가요. |

비밀번호는 **최소 한 번은 물어봐야** 하잖아요? 그래서 `do-while`이 잘 맞아요.

> `var input: String`은 "String 상자를 만들되, 값은 나중에 넣겠다"는 뜻이에요.
> `do` 안에서 만든 변수는 `while (조건)`에서 쓸 수 없어서, 바깥에 미리 만들어 둔 거예요.

### `while` vs `do-while`

| | `while` | `do-while` |
| --- | --- | --- |
| 조건 검사 | 실행 **전**에 | 실행 **후**에 |
| 최소 실행 횟수 | 0번 (처음부터 거짓이면 한 번도 안 함) | **1번** |

## 4. "몇 번 만에 목표에 닿을까?" ⭐

`while`이 가장 빛나는 문제예요. 반복할 때마다 **횟수를 세면서**, 목표에 닿으면 멈춰요.

100만 원을 1년에 10%씩 불리면 몇 년 만에 200만 원이 넘을까요?

```kotlin
var savings = 1000000
var years = 0

while (savings < 2000000) {
    savings = savings * 110 / 100   // 10% 늘리기
    years++
}
println("${years}년 뒤 ${savings}원")   // 8년 뒤 2143588원
```

| 준비 | 반복 안에서 | 조건 |
| --- | --- | --- |
| 바뀌는 값(`savings`), 횟수(`years = 0`) | 값을 바꾸고 횟수 +1 | 목표에 **아직 못 닿은 동안** |

> `savings * 110 / 100`은 곱하기를 먼저 해서 정수 나누기로 소수점이 버려지는 걸 줄인 거예요. (05장)

## 5. `for` 를 `while` 로 바꿔 보기

`for`로 할 수 있는 건 `while`로도 할 수 있어요. 대신 **준비·조건·변화** 세 가지를 직접 써야 해요.

```kotlin
// for 로 쓰면
for (i in 1..10 step 3) {
    print("$i ")
}
println()

// while 로 쓰면
var i = 1            // ① 준비
while (i <= 10) {    // ② 조건
    print("$i ")
    i += 3           // ③ 변화
}
println()
// 둘 다: 1 4 7 10
```

`for`는 이 세 가지를 `1..10 step 3` 한 줄에 담아 줘서 실수가 적어요. 그래서 횟수가 정해져 있으면 `for`가 더 좋아요.

## 6. 깃발 변수로 반복 끝내기

참/거짓을 담는 변수(깃발)를 조건으로 쓰면, 반복 안 **어디서든** 깃발을 내려서 끝낼 수 있어요.

```kotlin
var isRunning = true
var turn = 0

while (isRunning) {
    turn++
    println("${turn}번째 차례")
    if (turn == 3) {
        isRunning = false   // 깃발 내리기: 이번 차례가 끝나면 반복이 멈춰요.
    }
}
println("게임 끝")
```

실행 결과:

```
1번째 차례
2번째 차례
3번째 차례
게임 끝
```

> `isRunning = false`를 해도 **그 자리에서 바로 멈추지는 않아요**. 중괄호 끝까지 마저 실행하고, 다음 조건 검사에서 끝나요.
> 그 자리에서 즉시 멈추고 싶으면 15장의 `break`를 써요.

## 꼭 기억할 것

1. `while (조건) { }` — 조건이 참인 동안 반복
2. 반복 안에서 조건이 언젠가 **거짓이 되도록** 값을 바꿔 줘야 해요.
3. `do { } while (조건)` — 최소 한 번은 실행
4. 멈추지 않으면 `Ctrl + C`
5. "몇 번 만에?" 문제는 `횟수 = 0` 준비 → 반복 안에서 `횟수++` → 목표에 닿으면 멈춤

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `count++`를 빼먹음 | 무한 루프가 돼요. |
| `val count = 1` | 값을 바꿔야 하니 `var`예요. |
| `do` 안에서 `val input = readln()` 후 `while (input != ...)` | `do` 안에서 만든 변수는 `while` 조건에서 안 보여요. 바깥에 만드세요. |
| `while (count <= 3);` | 괄호 뒤에 세미콜론을 붙이면 안 돼요. |
| `isRunning = false` 다음 줄도 안 실행될 거라 생각 | 중괄호 끝까지는 실행돼요. 즉시 멈추려면 `break` (15장) |
| 조건을 반대로 씀 `while (savings >= 2000000)` | 처음부터 거짓이라 한 번도 안 돌아요. "아직 못 닿은 동안"으로 쓰세요. |

## 연습 문제 정답

### 연습 1. `while`로 1부터 5까지 출력

```kotlin
var i = 1
while (i <= 5) {
    println(i)
    i++
}
```

### 연습 2. 합이 100을 넘을 때까지 1, 2, 3... 더하기

```kotlin
var sum = 0
var n = 0
while (sum <= 100) {
    n++
    sum += n
}
println("1부터 ${n}까지 더하면 합계가 ${sum}(으)로 100을 넘어요.")
// 1부터 14까지 더하면 합계가 105(으)로 100을 넘어요.
```

### 연습 3. 저금통: 목표 금액이 될 때까지 입금받기

```kotlin
var total = 0
while (total < 10000) {
    print("넣을 금액: ")
    val amount = readln().toInt()
    total += amount
    println("현재 ${total}원")
}
println("목표 달성!")
```

### 연습 4. `do-while`로 1~10 사이 숫자를 입력받을 때까지 반복

```kotlin
var number: Int
do {
    print("1~10 사이 숫자: ")
    number = readln().toInt()
} while (number < 1 || number > 10)
println("입력한 숫자: $number")
```

### 연습 5. (도전) 숫자의 자릿수 합

```kotlin
var number = 1234
var digitSum = 0
while (number > 0) {
    digitSum += number % 10   // 마지막 자리 숫자
    number /= 10              // 마지막 자리 지우기
}
println("자릿수 합: $digitSum")   // 자릿수 합: 10
```

해석: `1234 % 10 = 4`, `1234 / 10 = 123` → `123 % 10 = 3`, `123 / 10 = 12` → ... 이렇게 한 자리씩 떼어 내요.

### 연습 6. 종이를 몇 번 접으면 에베레스트보다 두꺼워질까?

```kotlin
var thickness = 0.1        // 종이 두께 0.1mm
val everest = 8848000.0    // 8848m 를 mm 로
var folds = 0

while (thickness < everest) {
    thickness *= 2   // 접을 때마다 두께가 두 배
    folds++
}
println("${folds}번 접으면 돼요.")   // 27번 접으면 돼요.
```

### 연습 7. `for` 를 `while` 로 바꾸기

```kotlin
var n = 2
while (n <= 20) {
    print("$n ")
    n += 2
}
println()
// 2 4 6 8 10 12 14 16 18 20
```

### 연습 8. (도전) 콜라츠 추측

```kotlin
var number = 6
var steps = 0

while (number != 1) {
    if (number % 2 == 0) {
        number /= 2
    } else {
        number = number * 3 + 1
    }
    print("$number ")
    steps++
}
println()
println("${steps}번 만에 1이 됐어요.")
```

실행 결과:

```
3 10 5 16 8 4 2 1 
8번 만에 1이 됐어요.
```

언제 끝날지 미리 알 수 없는 반복이라 `for`가 아니라 `while`이 딱 맞아요.
