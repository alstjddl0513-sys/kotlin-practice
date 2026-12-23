# Chapter 10. 조건문 `if`

## 이번 장에서 배울 것

- 조건에 따라 **실행할지 말지** 정하는 `if`
- 조건이 거짓일 때 실행하는 `else`
- `if` 안의 `if` (중첩 `if`)
- `if` 두 개와 `if - else`의 차이
- 중괄호 안에서 만든 변수는 밖에서 못 쓴다는 것 (변수의 범위)

## 조건문이란?

지금까지는 코드가 위에서 아래로 **모든 줄이** 실행됐어요.
조건문을 쓰면 "**만약 ~라면** 이걸 하고, **아니면** 저걸 해라"처럼 상황에 따라 다른 일을 시킬 수 있어요.

## 1. `if`

```kotlin
val age = 20

if (age >= 19) {
    println("성인입니다.")
}
println("끝")
```

실행 결과:

```
성인입니다.
끝
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `if` | "만약"이에요. |
| `(age >= 19)` | 괄호 안에 **조건**을 써요. 09장에서 배운 `true`/`false`가 나오는 식이에요. |
| `{ ... }` | 조건이 `true`일 때만 실행할 코드를 중괄호 안에 써요. |

→ 읽는 법: **"만약 age가 19 이상이라면, 중괄호 안을 실행해라."**

`age`가 `15`라면? 조건이 `false`라서 중괄호 안을 **건너뛰고** `끝`만 출력돼요.

## 2. `if` - `else`

```kotlin
val age = 15

if (age >= 19) {
    println("성인입니다.")
} else {
    println("미성년자입니다.")
}
```

실행 결과:

```
미성년자입니다.
```

| 조각 | 뜻 |
| --- | --- |
| `else` | "그렇지 않으면"이에요. 조건이 `false`일 때 실행돼요. |

**`if`와 `else` 중에 딱 하나만** 실행돼요. 둘 다 실행되거나, 둘 다 안 되는 일은 없어요.

### 흐름 그림

```
         age >= 19 ?
          /       \
       true       false
        |           |
  "성인입니다"   "미성년자입니다"
          \       /
           다음 코드
```

## 3. 입력과 함께 쓰기

```kotlin
print("점수를 입력하세요: ")
val score = readln().toInt()

if (score >= 60) {
    println("합격!")
} else {
    println("불합격...")
}
```

이제 실행할 때마다 입력에 따라 결과가 달라지는 **진짜 프로그램**이 됐어요!

## 4. 중괄호 안에 여러 줄 쓰기

```kotlin
if (score >= 90) {
    println("우수 학생입니다!")
    println("장학금 대상입니다.")
}
```

중괄호 안에는 몇 줄이든 쓸 수 있어요. 조건이 참이면 전부 실행돼요.

## 들여쓰기를 꼭 지켜요

```kotlin
// 👍 읽기 쉬움
if (age >= 19) {
    println("성인")
}

// 👎 실행은 되지만 어디까지가 if 안인지 알아보기 어려움
if (age >= 19) {
println("성인")
}
```

> 💡 VS Code에서 `Shift + Alt + F`를 누르면 들여쓰기를 자동으로 정리해 줘요. (코틀린 확장이 설치돼 있어야 해요)

## 5. `if` 안의 `if` (중첩 `if`)

아이디가 맞을 때만 비밀번호를 검사하고 싶다면, `if` 안에 `if`를 또 쓰면 돼요.

```kotlin
val id = "kotlin"
val password = "1234"

if (id == "kotlin") {
    if (password == "1234") {
        println("로그인 성공!")
    } else {
        println("비밀번호가 틀렸어요.")
    }
} else {
    println("없는 아이디예요.")
}
```

```
          아이디 맞음?
          /         \
       true         false
        |             |
   비밀번호 맞음?   "없는 아이디예요."
     /      \
  true      false
   |          |
"로그인 성공!" "비밀번호가 틀렸어요."
```

들여쓰기가 한 칸씩 깊어지니까, 어느 `else`가 어느 `if`의 짝인지 들여쓰기로 알아볼 수 있어요.

## 6. `if` 두 개 vs `if - else`

```kotlin
val number = 15

// if 두 개: 각각 따로 검사해요. 둘 다 실행될 수도 있어요.
if (number % 3 == 0) {
    println("3의 배수")
}
if (number % 5 == 0) {
    println("5의 배수")
}
```

실행 결과:

```
3의 배수
5의 배수
```

15는 3의 배수이면서 5의 배수라서 **둘 다** 출력돼요.
`if - else`였다면 둘 중 **하나만** 실행됐을 거예요. "하나만 골라야 하나, 각각 따로 따져야 하나"를 먼저 생각하고 고르세요.

## 7. 중괄호 안에서 만든 변수는 밖에서 못 써요

```kotlin
val age = 20
if (age >= 19) {
    val message = "성인"
}
println(message)   // ❌ 에러!
```

```
error: unresolved reference 'message'.
```

해석: `message`는 `if`의 중괄호 **안에서** 태어나서, 중괄호가 끝나면 사라져요. 밖에서는 "그런 변수 몰라요"가 돼요.
변수가 살아 있는 구역을 **범위(스코프, scope)** 라고 해요.

밖에서도 쓰려면 변수를 **중괄호 밖에** 먼저 만들어 두세요.

```kotlin
var message = "미성년자"
if (age >= 19) {
    message = "성인"
}
println(message)   // 성인
```

> 11장에서 배우는 `if` 식을 쓰면 `val message = if (age >= 19) "성인" else "미성년자"`처럼 더 짧게 쓸 수 있어요.

## 꼭 기억할 것

1. `if (조건) { 참일 때 }`
2. `if (조건) { 참일 때 } else { 거짓일 때 }` — 둘 중 하나만 실행
3. 조건에는 `true`/`false`가 나오는 식을 써요.
4. `if`를 여러 개 따로 쓰면 각각 검사해서 여러 개가 실행될 수 있어요.
5. 중괄호 `{ }` 안에서 만든 변수는 그 안에서만 쓸 수 있어요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `if age >= 19 {` | 조건은 괄호로 감싸야 해요. → `if (age >= 19) {` |
| `if (age = 19)` | 비교는 `==`예요. |
| `else (age < 19) {` | `else`에는 조건을 쓰지 않아요. 조건이 필요하면 11장의 `else if`를 써요. |
| `}`를 빼먹음 | `if`의 `{`와 `}`도 짝이 맞아야 해요. |
| `if (age >= 19);` | 괄호 뒤에 세미콜론 `;`을 붙이면 안 돼요. |
| `if` 안에서 `val message = ...` 후 밖에서 `println(message)` | `unresolved reference` 에러. 변수를 `if` 밖에 먼저 만드세요. |
| 하나만 골라야 하는데 `if`를 두 개 씀 | 둘 다 실행될 수 있어요. 하나만 실행하려면 `else`로 이으세요. |

## 연습 문제 정답

### 연습 1. 숫자가 양수인지 확인하기

```kotlin
print("숫자를 입력하세요: ")
val number = readln().toInt()

if (number > 0) {
    println("양수입니다.")
} else {
    println("양수가 아닙니다.")
}
```

### 연습 2. 짝수/홀수 판별

```kotlin
print("숫자를 입력하세요: ")
val number = readln().toInt()

if (number % 2 == 0) {
    println("${number}은(는) 짝수입니다.")
} else {
    println("${number}은(는) 홀수입니다.")
}
```

### 연습 3. 비밀번호 확인

```kotlin
print("비밀번호: ")
val password = readln()

if (password == "1234") {
    println("로그인 성공!")
} else {
    println("비밀번호가 틀렸습니다.")
}
```

### 연습 4. 놀이기구 탑승 (논리 연산자와 함께)

```kotlin
print("키(cm): ")
val height = readln().toInt()
print("나이: ")
val age = readln().toInt()

if (height >= 130 && age >= 8) {
    println("탑승 가능합니다. 즐거운 시간 되세요!")
} else {
    println("죄송하지만 탑승할 수 없습니다.")
}
```

### 연습 5. 두 수 중 큰 수 출력하기

```kotlin
print("첫 번째 숫자: ")
val a = readln().toInt()
print("두 번째 숫자: ")
val b = readln().toInt()

if (a > b) {
    println("큰 수는 $a")
} else {
    println("큰 수는 $b")
}
```

> 두 수가 같으면 `else`로 가서 `b`가 출력돼요. 같은 경우를 따로 처리하려면 11장의 `else if`가 필요해요.

### 연습 6. 아이디와 비밀번호 확인 (중첩 `if`)

```kotlin
print("아이디: ")
val id = readln()
print("비밀번호: ")
val password = readln()

if (id == "kotlin") {
    if (password == "1234") {
        println("로그인 성공!")
    } else {
        println("비밀번호가 틀렸어요.")
    }
} else {
    println("없는 아이디예요.")
}
```

### 연습 7. 3의 배수, 5의 배수 각각 알려 주기

```kotlin
print("숫자: ")
val number = readln().toInt()

if (number % 3 == 0) {
    println("3의 배수예요.")
}
if (number % 5 == 0) {
    println("5의 배수예요.")
}
```

15를 넣으면 두 줄 다, 9를 넣으면 첫 줄만, 7을 넣으면 아무것도 출력되지 않아요.

### 연습 8. 변수 범위 에러 고치기

```kotlin
// ❌ 틀린 코드
val myScore = 75
if (myScore >= 60) {
    val result = "합격"
} else {
    val result = "불합격"
}
println(result)
```

```kotlin
// ✅ 고친 코드
val myScore = 75
var result = "불합격"
if (myScore >= 60) {
    result = "합격"
}
println(result)   // 합격
```

해석: `result`를 `if` 밖에서 먼저 만들고, `if` 안에서는 값만 바꿔요.
