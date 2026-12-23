# Chapter 06. 문자열 다루기

## 이번 장에서 배울 것

- 문자열 이어 붙이기 `+`
- 문자열 안에 변수 넣기 (**문자열 템플릿** `$`)
- 문자열의 길이, 대·소문자 바꾸기, 글자 하나 꺼내기
- 찾기·바꾸기·자르기: `contains`, `replace`, `substring` 등
- 문자열 기능은 **원래 값을 바꾸지 않는다**는 것
- 문자열 안에 `$` 글자 그대로 쓰기

## 1. 문자열 이어 붙이기

```kotlin
val first = "코틀"
val second = "린"
println(first + second)   // 코틀린
```

문자열끼리 `+`를 하면 숫자처럼 더해지는 게 아니라 **이어 붙어요**.

```kotlin
println("1" + "2")   // 12  ← 문자열이라 이어 붙음
println(1 + 2)       // 3   ← 숫자라 더해짐
```

## 2. 문자열 템플릿 `$` ⭐ 아주 많이 써요

문자열 안에 `$변수이름`을 쓰면 그 자리에 **변수의 값이 들어가요**.

```kotlin
val name = "민수"
val age = 20
println("내 이름은 $name 이고, 나이는 $age 살이야.")
```

실행 결과:

```
내 이름은 민수 이고, 나이는 20 살이야.
```

`+`로 쓰면 이렇게 복잡해져요. 템플릿이 훨씬 읽기 쉽죠?

```kotlin
println("내 이름은 " + name + " 이고, 나이는 " + age + " 살이야.")
```

### 바로 뒤에 글자가 붙을 때는 `${ }`

```kotlin
println("${name}이고, ${age}살이야.")   // 민수이고, 20살이야.
```

해석: `$name이고`라고 쓰면 코틀린은 `name이고`라는 이름의 변수를 찾다가 에러가 나요.
`${name}`처럼 중괄호로 감싸면 "변수 이름은 여기까지"라고 알려 줄 수 있어요.

### 계산식도 넣을 수 있어요

```kotlin
val a = 3
val b = 5
println("$a + $b = ${a + b}")   // 3 + 5 = 8
```

`${ }` 안에는 계산식을 넣을 수 있고, 계산된 결과가 들어가요.

## 3. 문자열의 기능들

변수 이름 뒤에 `.`(점)을 찍으면 그 값이 가진 기능을 쓸 수 있어요.

```kotlin
val word = "Kotlin"
println(word.length)        // 6        글자 수
println(word.uppercase())   // KOTLIN   모두 대문자로
println(word.lowercase())   // kotlin   모두 소문자로
println(word[0])            // K        0번째 글자
println(word[1])            // o        1번째 글자
```

| 쓰는 법 | 하는 일 |
| --- | --- |
| `.length` | 글자 수를 알려 줘요. (띄어쓰기도 한 글자로 세요) |
| `.uppercase()` | 영어를 모두 대문자로 바꾼 결과를 줘요. |
| `.lowercase()` | 영어를 모두 소문자로 바꾼 결과를 줘요. |
| `[번호]` | 그 위치의 글자(`Char`)를 꺼내요. |

### ⚠️ 번호는 0부터 시작해요

```
글자:   K  o  t  l  i  n
번호:   0  1  2  3  4  5
```

첫 글자는 `[0]`, 마지막 글자는 `[길이 - 1]`이에요. 프로그래밍에서는 거의 모든 번호가 0부터 시작해요.

## 4. 찾기·바꾸기·자르기

```kotlin
val word = "Hello Kotlin"
println(word.contains("Kot"))            // true
println(word.startsWith("He"))           // true
println(word.endsWith("in"))             // true
println(word.replace("Kotlin", "World")) // Hello World
println(word.substring(0, 5))            // Hello
println(word.substring(6))               // Kotlin
println(word.reversed())                 // niltoK olleH
println("ab".repeat(3))                  // ababab
```

| 쓰는 법 | 하는 일 | 결과 |
| --- | --- | --- |
| `.contains("글자")` | 그 글자가 들어 있나? | `true` / `false` |
| `.startsWith("글자")` | 그 글자로 시작하나? | `true` / `false` |
| `.endsWith("글자")` | 그 글자로 끝나나? | `true` / `false` |
| `.replace("A", "B")` | A를 모두 B로 바꾼 결과 | 문자열 |
| `.substring(시작, 끝)` | 시작 번호부터 **끝 번호 바로 앞까지** 잘라낸 결과 | 문자열 |
| `.substring(시작)` | 시작 번호부터 끝까지 | 문자열 |
| `.reversed()` | 거꾸로 뒤집은 결과 | 문자열 |
| `.repeat(횟수)` | 횟수만큼 이어 붙인 결과 | 문자열 |

> `true`와 `false`는 "맞다/아니다"를 나타내는 값이에요. 04장의 `Boolean`이고, 09장부터 조건을 따질 때 아주 많이 써요.

### `substring(0, 5)`는 왜 5번 글자를 안 줄까?

```
글자:   H  e  l  l  o     K  o  t  l  i  n
번호:   0  1  2  3  4  5  6  7  8  9  10 11
        └─── 0~4 ───┘
```

`substring(시작, 끝)`은 **끝 번호는 빼고** 잘라요. 그래서 `끝 - 시작`이 잘라낸 글자 수(5 - 0 = 5글자)가 돼요.

## 5. 문자열은 바뀌지 않아요 ⚠️

```kotlin
val word = "kotlin"
word.uppercase()      // 대문자로 바꾼 "새 문자열"을 만들기만 하고 버려요.
println(word)         // kotlin   ← 그대로예요!

val upper = word.uppercase()   // 결과를 변수에 담아야 해요.
println(upper)        // KOTLIN
```

`uppercase()`, `replace()`, `substring()`은 원래 문자열을 고치는 게 아니라 **바뀐 새 문자열을 돌려줘요**.
결과를 쓰려면 바로 출력하거나 변수에 넣어야 해요.

## 6. `$` 글자를 그대로 쓰고 싶을 때

`$`는 템플릿 기호라서, 달러 표시를 쓰려면 앞에 `\`를 붙여요. (02장의 `\"`와 같은 방법이에요.)

```kotlin
println("가격: \$5")   // 가격: $5
```

## 꼭 기억할 것

1. 문자열 안에 변수를 넣을 때는 `$변수` 또는 `${변수}`
2. 계산식은 `${a + b}`처럼 중괄호 안에
3. 글자 번호는 0부터 시작해요.
4. `substring(시작, 끝)`은 끝 번호를 빼고 잘라요.
5. 문자열 기능은 원래 값을 바꾸지 않아요. 결과를 변수에 담으세요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `println("$name님")` | `name님`이라는 변수를 찾아요. → `"${name}님"` |
| `println("$a + $b")` 로 합이 나올 거라 생각 | 글자 그대로 `3 + 5`가 나와요. 계산하려면 `${a + b}` |
| `word.length()` | `length`는 괄호를 붙이지 않아요. |
| `word.uppercase` | `uppercase`는 괄호를 붙여야 해요. → `uppercase()` |
| `word[6]` (6글자짜리에서) | 번호는 0~5까지라 에러가 나요. |
| `word.uppercase()` 만 쓰고 `println(word)` | 원래 문자열은 안 바뀌어요. → `println(word.uppercase())` |
| `"Hello".substring(0, 4)` 가 Hello 일 거라 생각 | 끝 번호는 빠져서 `Hell`이에요. → `substring(0, 5)` |
| `word.contains("kot")` 가 false | 대소문자를 구별해요. `"Kot"`과 `"kot"`은 달라요. |

> `length`는 괄호가 없고 `uppercase()`는 괄호가 있어서 헷갈리죠?
> `length`는 값이 가진 **정보**(속성)이고, `uppercase()`는 값에게 시키는 **동작**(함수)이라서 그래요. 28장에서 자세히 배워요.

## 연습 문제 정답

### 연습 1. 문자열 템플릿으로 자기소개

```kotlin
val name = "김코틀"
val age = 20
val hobby = "게임"
println("안녕하세요. 저는 ${name}입니다. ${age}살이고, 취미는 ${hobby}이에요.")
```

### 연습 2. 계산 결과를 템플릿으로 출력

```kotlin
val price = 1200
val count = 3
println("${price}원짜리 ${count}개는 ${price * count}원입니다.")
// 1200원짜리 3개는 3600원입니다.
```

### 연습 3. 문자열 기능 사용하기

```kotlin
val word = "Hello Kotlin"
println(word.length)       // 12
println(word.uppercase())  // HELLO KOTLIN
println(word[0])           // H
println(word[6])           // K
```

### 연습 4. 마지막 글자 꺼내기

```kotlin
val word = "Hello Kotlin"
println(word[word.length - 1])   // n
```

해석: 길이가 12니까 마지막 번호는 12 - 1 = 11이에요.

### 연습 5. 전화번호 다듬기

```kotlin
val phone = "010-1234-5678"
println(phone.replace("-", ""))   // 01012345678
println(phone.substring(0, 3))    // 010
println(phone.substring(9))       // 5678
```

해석: `-`는 3번, 8번 자리에 있어요. 그래서 끝 네 자리는 9번부터 시작해요.

### 연습 6. 제목 꾸미기

```kotlin
val title = "오늘의 할 일"
val line = "=".repeat(20)
println(line)
println(title)
println(line)
```

실행 결과:

```
====================
오늘의 할 일
====================
```

### 연습 7. 이메일 검사하기

```kotlin
val email = "minsu@test.com"
println(email.contains("@"))     // true
println(email.endsWith(".com"))  // true
println(email.startsWith("@"))   // false
```

### 연습 8. 원래 문자열은 바뀌지 않아요

```kotlin
val word = "apple"
word.uppercase()
println(word)    // apple

val upperWord = word.uppercase()
println(upperWord)   // APPLE
```
