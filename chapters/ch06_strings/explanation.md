# Chapter 06. 문자열 다루기

## 이번 장에서 배울 것

- 문자열 이어 붙이기 `+`
- 문자열 안에 변수 넣기 (**문자열 템플릿** `$`)
- 문자열의 길이, 대·소문자 바꾸기, 글자 하나 꺼내기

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

## 꼭 기억할 것

1. 문자열 안에 변수를 넣을 때는 `$변수` 또는 `${변수}`
2. 계산식은 `${a + b}`처럼 중괄호 안에
3. 글자 번호는 0부터 시작해요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `println("$name님")` | `name님`이라는 변수를 찾아요. → `"${name}님"` |
| `println("$a + $b")` 로 합이 나올 거라 생각 | 글자 그대로 `3 + 5`가 나와요. 계산하려면 `${a + b}` |
| `word.length()` | `length`는 괄호를 붙이지 않아요. |
| `word.uppercase` | `uppercase`는 괄호를 붙여야 해요. → `uppercase()` |
| `word[6]` (6글자짜리에서) | 번호는 0~5까지라 에러가 나요. |

> `length`는 괄호가 없고 `uppercase()`는 괄호가 있어서 헷갈리죠?
> `length`는 값이 가진 **정보**(속성)이고, `uppercase()`는 값에게 시키는 **동작**(함수)이라서 그래요. 28장에서 자세히 배워요.

## 연습 문제 정답

### 연습 1. 문자열 템플릿으로 자기소개

```kotlin
val name = "김코틀"
val age = 20
val hobby = "게임"
println("안녕하세요. 저는 ${name}입니다. ${age}살이고, 취미는 ${hobby}예요.")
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
