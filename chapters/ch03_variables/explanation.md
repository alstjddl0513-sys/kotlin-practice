# Chapter 03. 변수

## 이번 장에서 배울 것

- 값을 저장해 두는 **변수**
- 바꿀 수 없는 변수 `val`, 바꿀 수 있는 변수 `var`
- 변수 값을 다른 변수에 넣기, 두 변수의 값 바꾸기
- 변수 관련 에러 메시지 읽는 법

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
> 값이 실수로 바뀌는 일을 막아 줘서, 코틀린 공식 안내에서도 이렇게 권해요.

## 변수 이름 짓는 규칙

| 규칙 | 좋은 예 | 나쁜 예 |
| --- | --- | --- |
| 숫자로 시작할 수 없어요 | `player1` | `1player` |
| 띄어쓰기를 쓸 수 없어요 | `myName` | `my name` |
| `val`, `fun` 같은 예약어는 못 써요 | `value` | `val` |
| 여러 단어는 두 번째 단어부터 대문자로 (카멜 표기법) | `favoriteFood` | `favoritefood` |
| 뜻이 드러나게 지어요 | `age` | `a` |

## 변수 값을 다른 변수에 넣으면?

```kotlin
val a = 10
var b = a      // a 상자의 값(10)을 "복사"해서 b 상자에 넣어요.
b = 20         // b 상자만 바뀌어요.
println("$a $b")   // 10 20
```

해석: `var b = a`는 "b와 a를 묶어라"가 아니라 **"지금 a에 들어 있는 값을 b에 넣어라"**예요.
그래서 나중에 `b`를 바꿔도 `a`는 그대로 10이에요.

> `"$a $b"`는 문자열 안에 변수 값을 넣는 방법이에요. 06장에서 자세히 배우니, 지금은 "a와 b 값을 띄어서 출력한다" 정도로만 알아 두세요.

## 두 변수의 값 바꾸기 (임시 상자)

컵 두 개에 콜라와 사이다가 있어요. 내용물을 서로 바꾸려면 **빈 컵 하나**가 더 필요하죠?
변수도 똑같아요.

```kotlin
var cup1 = "콜라"
var cup2 = "사이다"

val temp = cup1   // 1. 빈 컵(temp)에 콜라를 잠깐 옮겨요.
cup1 = cup2       // 2. cup1 에 사이다를 넣어요.
cup2 = temp       // 3. cup2 에 잠깐 옮겨 둔 콜라를 넣어요.

println(cup1)     // 사이다
println(cup2)     // 콜라
```

| 단계 | cup1 | cup2 | temp |
| --- | --- | --- | --- |
| 처음 | 콜라 | 사이다 | (없음) |
| `val temp = cup1` | 콜라 | 사이다 | 콜라 |
| `cup1 = cup2` | 사이다 | 사이다 | 콜라 |
| `cup2 = temp` | 사이다 | 콜라 | 콜라 |

`temp` 없이 `cup1 = cup2`부터 하면 콜라가 사라져 버려요. 두 컵 모두 사이다가 돼요.

## 변수 에러 메시지 읽는 법

01장에서 배운 대로 에러 메시지는 **`파일:줄:칸: error: 내용`** 순서예요. 변수에서 자주 만나는 에러 세 가지를 알아 두세요.

### 1) 같은 이름으로 두 번 만들었을 때

```kotlin
fun main() {
    var score = 70
    var score = 90
}
```

```
practice.kt:2:9: error: conflicting declarations:
local var score: Int
local var score: Int
practice.kt:3:9: error: conflicting declarations:
local var score: Int
local var score: Int
```

같은 에러가 **두 줄 모두**(2번째 줄, 3번째 줄)에 나와요. 줄 번호는 `fun main() {`을 1번째 줄로 세요. `:9`는 그 줄의 **9번째 글자**(`score`가 시작하는 곳)예요.

해석: "선언(declaration)이 충돌(conflicting)해요. `score`가 두 개예요." → 두 번째로 만든 `var score = 90`에서 `var`를 지우세요.

### 2) 변수 이름에 오타가 났을 때

```kotlin
fun main() {
    val score = 70
    println(scor)
}
```

```
practice.kt:3:13: error: unresolved reference 'scor'.
```

해석: "`scor`가 뭔지 못 찾겠어요." → 01장에서 본 `Println` 에러와 같은 종류예요. 이름을 정확히 쓰세요.

### 3) `val`에 다시 값을 넣었을 때

```
error: 'val' cannot be reassigned.
```

해석: "`val`은 다시 값을 넣을 수 없어요." → `var`로 바꾸거나, 값을 바꾸는 줄을 지우세요.

## 꼭 기억할 것

1. `=`는 "같다"가 아니라 "넣어라"예요.
2. `val`은 못 바꾸고, `var`는 바꿀 수 있어요.
3. 변수를 출력할 때는 따옴표를 쓰지 않아요.
4. 두 변수의 값을 바꿀 때는 임시 변수(`temp`)를 하나 더 써요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `var score = 70` 다음 줄에 `var score = 90` | 같은 이름의 변수를 두 번 만들 수 없어요. 바꿀 때는 `score = 90` |
| `println("name")` | 따옴표 때문에 변수 값이 아니라 글자 "name"이 나와요. |
| `println(Name)` | 대소문자가 달라요. `name`과 `Name`은 다른 변수예요. |
| 변수를 만들기 전에 사용 | 코드는 위에서 아래로 실행돼요. 변수를 먼저 만들어야 해요. |
| `val 1st = "a"` | 숫자로 시작하는 이름은 안 돼요. 문법 에러가 여러 줄 나와요. → `first` |
| `cup1 = cup2` 다음 `cup2 = cup1` 로 값 바꾸기 | 첫 줄에서 cup1 의 원래 값이 사라져요. 임시 변수를 쓰세요. |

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

### 연습 5. 아침 메뉴와 점심 메뉴 바꾸기

```kotlin
var breakfast = "김밥"
var lunch = "라면"

val temp = breakfast
breakfast = lunch
lunch = temp

println(breakfast)   // 라면
println(lunch)       // 김밥
```

### 연습 6. 걸음 수 누적하기

```kotlin
var steps = 0
steps = steps + 1000
println(steps)   // 1000
steps = steps + 2500
println(steps)   // 3500
steps = steps + 1500
println(steps)   // 5000
```

해석: `steps = steps + 1000`은 "지금 steps 값에 1000을 더해서 다시 steps에 넣어라"예요. 오른쪽을 먼저 계산해요.
05장에서 이걸 `steps += 1000`으로 줄여 쓰는 법을 배워요.

### 연습 7. 틀린 코드 고치기

```kotlin
// ❌ 틀린 코드
val 2ndPlace = "민수"
val my pet = "강아지"
val color = "빨강"
color = "파랑"
println(colr)
```

```kotlin
// ✅ 고친 코드
val secondPlace = "민수"
val myPet = "강아지"
var color = "빨강"
color = "파랑"
println(color)
```

| 틀린 코드 | 이유 | 고친 방법 |
| --- | --- | --- |
| `val 2ndPlace` | 숫자로 시작하는 이름 | `secondPlace` |
| `val my pet` | 이름에 띄어쓰기 | `myPet` (카멜 표기법) |
| `val color` 다음 `color = "파랑"` | `'val' cannot be reassigned.` | `var color` |
| `println(colr)` | `unresolved reference 'colr'.` | `println(color)` |
