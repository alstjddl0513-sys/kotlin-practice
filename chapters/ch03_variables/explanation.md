# Chapter 03. 변수

## 이번 장에서 배울 것

- 값을 저장해 두는 **변수**
- 바꿀 수 없는 변수 `val`, 바꿀 수 있는 변수 `var`

## 변수란?

변수는 **이름표가 붙은 상자**예요.
상자에 값을 넣어 두고, 나중에 이름으로 꺼내 쓸 수 있어요.

```kotlin
val name = "민수"
println(name)
```

실행 결과:

```
민수
```

## 한 줄씩 해석하기

### `val name = "민수"`

| 조각 | 뜻 |
| --- | --- |
| `val` | "변수를 만들겠다"는 표시예요. value(값)의 줄임말이에요. |
| `name` | 변수의 이름(상자의 이름표)이에요. 내가 원하는 이름으로 지을 수 있어요. |
| `=` | 수학의 "같다"가 **아니에요**. "오른쪽 값을 왼쪽 상자에 **넣어라**"라는 뜻이에요. |
| `"민수"` | 상자에 넣을 값이에요. |

→ 읽는 법: **"name이라는 상자를 만들고, 그 안에 "민수"를 넣어라."**

### `println(name)`

따옴표가 **없다**는 게 중요해요.

```kotlin
println(name)    // 민수   ← name 상자 안의 값을 꺼내서 출력
println("name")  // name   ← 그냥 "name"이라는 글자를 출력
```

## `val` 과 `var`

| | `val` | `var` |
| --- | --- | --- |
| 뜻 | value (값) | variable (변하는 것) |
| 값을 바꿀 수 있나? | ❌ 한 번 넣으면 끝 | ⭕ 몇 번이든 바꿀 수 있음 |
| 언제 쓰나? | 이름, 생일처럼 안 바뀌는 값 | 점수, 나이처럼 바뀌는 값 |

```kotlin
var score = 70
println(score)   // 70

score = 90       // 상자 안의 값을 90으로 바꿔요. 이때는 var 를 다시 쓰지 않아요!
println(score)   // 90
```

`val`로 만든 변수에 다시 값을 넣으면 **에러**가 나요.

```kotlin
val birthday = "1월 1일"
birthday = "2월 2일"   // ❌ error: 'val' cannot be reassigned.
```

> 💡 **처음엔 무조건 `val`로 만들고, 바꿔야 할 때만 `var`로 바꾸세요.**
> 값이 실수로 바뀌는 일을 막아 줘서, 코틀린 개발자들도 이렇게 해요.

## 변수 이름 짓는 규칙

| 규칙 | 좋은 예 | 나쁜 예 |
| --- | --- | --- |
| 숫자로 시작할 수 없어요 | `player1` | `1player` |
| 띄어쓰기를 쓸 수 없어요 | `myName` | `my name` |
| `val`, `fun` 같은 예약어는 못 써요 | `value` | `val` |
| 여러 단어는 두 번째 단어부터 대문자로 (카멜 표기법) | `favoriteFood` | `favoritefood` |
| 뜻이 드러나게 지어요 | `age` | `a` |

## 꼭 기억할 것

1. `=`는 "같다"가 아니라 "넣어라"예요.
2. `val`은 못 바꾸고, `var`는 바꿀 수 있어요.
3. 변수를 출력할 때는 따옴표를 쓰지 않아요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `var score = 70` 다음 줄에 `var score = 90` | 같은 이름의 변수를 두 번 만들 수 없어요. 바꿀 때는 `score = 90` |
| `println("name")` | 따옴표 때문에 변수 값이 아니라 글자 "name"이 나와요. |
| `println(Name)` | 대소문자가 달라요. `name`과 `Name`은 다른 변수예요. |
| 변수를 만들기 전에 사용 | 코드는 위에서 아래로 실행돼요. 변수를 먼저 만들어야 해요. |

## 연습 문제 정답

### 연습 1. 좋아하는 색을 `val`에 저장해서 출력하기

```kotlin
val favoriteColor = "파란색"
println(favoriteColor)
```

### 연습 2. `var` 점수를 바꿔 가며 출력하기

```kotlin
var score = 50
println(score)
score = 80
println(score)
score = 100
println(score)
```

### 연습 3. `val` 값을 바꿔 보기

```kotlin
val city = "서울"
city = "부산"
```

컴파일하면 아래 에러가 나와요. 에러 메시지를 읽어 본 뒤 두 번째 줄을 지우세요.

```
error: 'val' cannot be reassigned.
```

해석: "`val`은 다시 값을 넣을(reassign) 수 없어요."

### 연습 4. 변수 두 개를 만들어 출력하기

```kotlin
val myName = "김코틀"
var myAge = 20
println(myName)
println(myAge)
```
