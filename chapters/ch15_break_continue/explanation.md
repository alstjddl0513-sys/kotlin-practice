# Chapter 15. `break`와 `continue`

## 이번 장에서 배울 것

- 반복을 **중간에 끝내는** `break`
- 이번 반복만 **건너뛰는** `continue`
- `while (true)` + `break`로 메뉴 프로그램 만들기
- 중첩 반복문에서 `break`는 **안쪽만** 끝낸다는 것
- 바깥 반복까지 한 번에 끝내는 **라벨** `outer@`
- `break`로 소수 판별하기

## 1. `break`: 반복문 탈출

```kotlin
for (i in 1..10) {
    if (i == 4) {
        break
    }
    println(i)
}
println("반복 끝")
```

실행 결과:

```
1
2
3
반복 끝
```

### 해석

- `i`가 1, 2, 3일 때는 조건이 거짓이라 그냥 출력해요.
- `i`가 4가 되면 `break`를 만나서 **반복문을 즉시 빠져나가요**. 5~10은 실행되지 않아요.
- 반복문 바로 다음 줄인 `println("반복 끝")`으로 넘어가요.

## 2. `continue`: 이번만 건너뛰기

```kotlin
for (i in 1..5) {
    if (i == 3) {
        continue
    }
    println(i)
}
```

실행 결과:

```
1
2
4
5
```

### 해석

- `i`가 3일 때 `continue`를 만나면, 아래 코드(`println`)를 **건너뛰고** 바로 **다음 반복**(`i = 4`)으로 가요.
- 반복문이 끝나는 게 아니라 **이번 한 번만** 건너뛰는 거예요.

### 한눈에 비교

| | `break` | `continue` |
| --- | --- | --- |
| 비유 | 수업 중에 **조퇴** | 오늘 수업 하나 **빼먹기** |
| 하는 일 | 반복문을 완전히 끝내요 | 이번 반복만 건너뛰고 계속해요 |

## 3. `while (true)` + `break` ⭐ 아주 자주 써요

`while (true)`는 조건이 항상 참이라 **영원히** 반복해요. 그 안에서 원하는 때에 `break`로 빠져나와요.

```kotlin
while (true) {
    print("명령을 입력하세요 (종료: q): ")
    val command = readln()

    if (command == "q") {
        println("프로그램을 종료합니다.")
        break
    }

    println("입력한 명령: $command")
}
```

실행 화면:

```
명령을 입력하세요 (종료: q): 안녕
입력한 명령: 안녕
명령을 입력하세요 (종료: q): 코틀린
입력한 명령: 코틀린
명령을 입력하세요 (종료: q): q
프로그램을 종료합니다.
```

언제 끝날지 사용자가 정하는 프로그램(메뉴, 게임 등)에서 이 모양을 정말 많이 써요. 20장 계산기에서도 써요.

## 4. 원하는 것을 찾으면 멈추기

50 이상인 7의 배수 중 가장 작은 수 찾기:

```kotlin
for (i in 50..100) {
    if (i % 7 == 0) {
        println("찾았다: $i")
        break
    }
}
// 찾았다: 56
```

찾은 뒤에는 더 볼 필요가 없으니 `break`로 끝내요.

## 5. 중첩 반복문의 `break` 는 안쪽만 끝내요

```kotlin
for (dan in 2..4) {
    for (i in 1..9) {
        if (i == 4) {
            break        // 안쪽 for 만 끝나요.
        }
        print("${dan * i} ")
    }
    println("← ${dan}단 끝")
}
```

실행 결과:

```
2 4 6 ← 2단 끝
3 6 9 ← 3단 끝
4 8 12 ← 4단 끝
```

`break`는 **자기를 감싸고 있는 가장 가까운 반복문 하나만** 끝내요.
그래서 안쪽 `for`는 `i == 4`에서 끝나지만, 바깥 `for`는 계속 다음 단으로 넘어가요.

## 6. 라벨: 바깥 반복까지 한 번에 끝내기

곱이 42가 되는 두 수를 **처음 하나만** 찾고 모든 반복을 끝내고 싶다면, 바깥 반복문에 **이름표(라벨)** 를 붙여요.

```kotlin
outer@ for (i in 1..9) {
    for (j in 1..9) {
        if (i * j == 42) {
            println("찾았다: $i x $j")
            break@outer   // outer 라는 이름의 반복문을 끝내요.
        }
    }
}
// 찾았다: 6 x 7
```

| 조각 | 뜻 |
| --- | --- |
| `outer@` | 반복문 앞에 붙이는 이름표예요. 이름은 마음대로 지어도 되고, 뒤에 `@`를 붙여요. |
| `break@outer` | "`outer`라는 반복문을 끝내라"예요. 앞에 `@`가 와요. |

`break@outer` 대신 그냥 `break`를 쓰면 안쪽만 끝나서 `7 x 6`도 찾아 버려요.
`continue@outer`도 있어요. "안쪽은 그만두고 바깥 반복의 **다음 차례**로 가라"는 뜻이에요.

## 7. `break` 로 소수 판별하기

소수는 1과 자기 자신으로만 나누어떨어지는 수예요. (2, 3, 5, 7, 11, ...)
2부터 하나씩 나눠 보다가 **나누어떨어지는 수를 하나라도 찾으면** 소수가 아니니 더 볼 필요가 없어요.

```kotlin
val n = 91
var isPrime = n >= 2

for (d in 2 until n) {
    if (n % d == 0) {
        isPrime = false
        println("$d (으)로 나누어떨어져요.")
        break
    }
}
println("${n}은(는) 소수인가요? $isPrime")
```

실행 결과:

```
7 (으)로 나누어떨어져요.
91은(는) 소수인가요? false
```

14장의 **깃발 변수**(`isPrime`)와 `break`를 함께 쓴 모양이에요. 처음엔 "소수다"라고 가정해 두고, 반례를 찾으면 깃발을 내리고 멈춰요.

## 꼭 기억할 것

1. `break` → 반복문을 **완전히** 끝내요.
2. `continue` → **이번 반복만** 건너뛰고 다음으로 가요.
3. `while (true) { ... if (끝낼 조건) break ... }` 는 메뉴·게임의 기본 모양이에요.
4. 중첩 반복문에서 `break`는 가장 가까운 반복문 하나만 끝내요. 바깥까지 끝내려면 `outer@`와 `break@outer`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `while (true)` 안에 `break`가 없음 | 영원히 안 끝나요. (`Ctrl + C`로 종료) |
| `break` 아래에 코드를 씀 | `break` 다음 줄은 실행될 수 없어요. |
| `while` 문에서 `continue` 전에 숫자를 안 늘림 | `continue`가 `i++`까지 건너뛰어서 무한 루프가 될 수 있어요. |
| 중첩 반복문 안쪽의 `break`로 전체를 끝내려 함 | 안쪽만 끝나요. → 라벨 `outer@` + `break@outer` |
| `@outer for (...)` / `break outer` | `@` 위치가 틀렸어요. 라벨은 `outer@`, 사용할 때는 `break@outer` |

마지막 실수의 예:

```kotlin
var i = 0
while (i < 5) {
    if (i == 2) {
        continue   // ❌ 아래 i++ 를 건너뛰어서 i 가 영원히 2
    }
    i++
}
```

## 연습 문제 정답

### 연습 1. 1부터 100까지 출력하다가 합이 50을 넘으면 멈추기

```kotlin
var sum = 0
for (i in 1..100) {
    sum += i
    println("$i 더함 → 합계 $sum")
    if (sum > 50) {
        break
    }
}
```

### 연습 2. 1부터 20까지 3의 배수만 빼고 출력

```kotlin
for (i in 1..20) {
    if (i % 3 == 0) {
        continue
    }
    print("$i ")
}
println()
// 1 2 4 5 7 8 10 11 13 14 16 17 19 20
```

### 연습 3. 따라 말하기 프로그램

```kotlin
while (true) {
    print("말해 보세요 (끝내려면 '그만'): ")
    val text = readln()
    if (text == "그만") {
        println("안녕히 가세요!")
        break
    }
    println("앵무새: $text")
}
```

### 연습 4. 0을 입력할 때까지 숫자 더하기

```kotlin
var total = 0
while (true) {
    print("숫자 (0 입력 시 종료): ")
    val number = readln().toInt()
    if (number == 0) {
        break
    }
    total += number
}
println("합계: $total")
```

### 연습 5. (도전) 음수는 무시하고 양수만 더하기 (0이면 종료)

```kotlin
var total = 0
while (true) {
    print("숫자 (0 입력 시 종료): ")
    val number = readln().toInt()
    if (number == 0) {
        break
    }
    if (number < 0) {
        println("음수는 더하지 않아요.")
        continue
    }
    total += number
}
println("양수의 합계: $total")
```

### 연습 6. 구구단에서 20을 넘으면 그 단은 그만

```kotlin
for (dan in 2..9) {
    for (i in 1..9) {
        val result = dan * i
        if (result > 20) {
            break
        }
        print("$result ")
    }
    println()
}
```

실행 결과 (앞부분):

```
2 4 6 8 10 12 14 16 18 
3 6 9 12 15 18 
4 8 12 16 20 
5 10 15 20 
...
```

### 연습 7. 합이 10인 두 주사위 눈 처음 하나만 찾기

```kotlin
outer@ for (a in 1..6) {
    for (b in 1..6) {
        if (a + b == 10) {
            println("첫 번째 조합: $a + $b")
            break@outer
        }
    }
}
// 첫 번째 조합: 4 + 6
```

### 연습 8. 입력한 수가 소수인지 판별하기

```kotlin
print("숫자: ")
val n = readln().toInt()
var isPrime = n >= 2

for (d in 2 until n) {
    if (n % d == 0) {
        isPrime = false
        break
    }
}

if (isPrime) {
    println("${n}은(는) 소수예요.")
} else {
    println("${n}은(는) 소수가 아니에요.")
}
```

`isPrime = n >= 2`라서 0, 1은 처음부터 `false`예요. 2를 넣으면 `2 until 2`가 비어 있어서 반복 없이 소수가 돼요.
