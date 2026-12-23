# Chapter 22. 리스트 (`List`)

## 이번 장에서 배울 것

- 값 여러 개를 순서대로 담는 **리스트**
- 리스트가 가진 편리한 기능들 (`first`, `last`, `contains`, `indexOf`...)
- 배열과 리스트의 차이
- 리스트 일부 꺼내기 (`take`, `drop`, `subList`, `getOrNull`)
- 리스트 더하기와 비교하기
- 문자열을 잘라 리스트로 만드는 `split`

## 리스트란?

리스트도 배열처럼 **값을 순서대로 여러 개** 담아요. 그런데 더 편리한 기능이 많고 출력도 쉬워서,
코틀린에서는 **배열보다 리스트를 훨씬 많이 써요.**

```kotlin
val fruits = listOf("사과", "바나나", "포도")
println(fruits)   // [사과, 바나나, 포도]   ← 그냥 출력해도 내용이 보여요!
```

## 1. 기본 사용법 (배열과 같아요)

```kotlin
val scores = listOf(90, 85, 77, 68, 95)

println(scores[0])     // 90
println(scores.size)   // 5

for (score in scores) {
    print("$score ")
}
println()
```

| 쓰는 법 | 뜻 |
| --- | --- |
| `listOf(...)` | 리스트를 만들어요. |
| `리스트[번호]` | 그 번호의 값을 꺼내요. 번호는 0부터! |
| `리스트.size` | 개수 |
| `for (값 in 리스트)` | 하나씩 꺼내기 |
| `리스트.indices` | 번호 범위 |

## 2. 리스트의 편리한 기능들

```kotlin
val fruits = listOf("사과", "바나나", "포도", "바나나")

println(fruits.first())            // 사과       첫 번째 값
println(fruits.last())             // 바나나     마지막 값
println(fruits.contains("포도"))   // true       들어 있나?
println("수박" in fruits)          // false      contains 와 같은 뜻
println(fruits.indexOf("바나나"))  // 1          처음 나오는 위치
println(fruits.indexOf("수박"))    // -1         없으면 -1
println(fruits.isEmpty())          // false      비어 있나?
```

| 기능 | 하는 일 |
| --- | --- |
| `first()` / `last()` | 첫 번째 / 마지막 값 |
| `contains(값)` 또는 `값 in 리스트` | 그 값이 들어 있으면 `true` |
| `indexOf(값)` | 그 값이 처음 나오는 번호. 없으면 `-1` |
| `isEmpty()` | 비어 있으면 `true` |
| `joinToString(" / ")` | 값들을 구분자로 이어서 하나의 문자열로 |

```kotlin
println(fruits.joinToString(" / "))   // 사과 / 바나나 / 포도 / 바나나
```

## 3. ⚠️ `listOf`로 만든 리스트는 바꿀 수 없어요

```kotlin
val fruits = listOf("사과", "바나나")
fruits[0] = "수박"    // ❌ 에러!
fruits.add("포도")    // ❌ 에러! add 라는 기능이 없어요.
```

`listOf`는 **읽기 전용** 리스트예요. 한 번 만들면 값을 바꾸거나 더할 수 없어요.
값을 바꾸고 더하려면 다음 장의 `mutableListOf`를 써요.

> 💡 왜 굳이 바꿀 수 없는 리스트를 쓸까요? 03장의 `val`과 같은 이유예요.
> 실수로 내용이 바뀌는 일을 막아 줘요. 바꿀 필요가 없으면 `listOf`를 쓰세요.

## 배열 vs 리스트

| | 배열 `arrayOf` | 리스트 `listOf` |
| --- | --- | --- |
| 그냥 `println` | 이상한 글자 | 내용이 보여요 |
| 칸 값 바꾸기 | ⭕ | ❌ (바꾸려면 `mutableListOf`) |
| 편리한 기능 | 적어요 | 많아요 |
| 주로 쓰는 곳 | 특별한 경우 | **대부분** |

## 4. 리스트를 함수에 넘기기

```kotlin
fun average(numbers: List<Int>): Double {
    var sum = 0
    for (n in numbers) {
        sum += n
    }
    return sum.toDouble() / numbers.size
}

fun main() {
    val scores = listOf(90, 85, 77)
    println(average(scores))   // 84.0
}
```

`List<Int>`는 "**Int가 들어 있는 리스트**"라는 자료형이에요. `< >` 안에 담긴 값의 자료형을 적어요.

| 자료형 | 뜻 |
| --- | --- |
| `List<Int>` | 정수 리스트 |
| `List<String>` | 문자열 리스트 |
| `List<Double>` | 실수 리스트 |

## 5. 리스트 일부 꺼내기

```kotlin
val ranks = listOf(10, 20, 30, 40, 50)

println(ranks.take(3))         // [10, 20, 30]   앞에서 3개
println(ranks.drop(2))         // [30, 40, 50]   앞에서 2개 빼고 나머지
println(ranks.subList(1, 3))   // [20, 30]       1번부터 3번 "전"까지
println(ranks.getOrNull(10))   // null           없는 번호면 에러 대신 null
println(ranks.lastIndex)       // 4              마지막 번호 (size - 1)
```

| 기능 | 하는 일 |
| --- | --- |
| `take(n)` | 앞에서 n개만 |
| `drop(n)` | 앞에서 n개를 버리고 나머지 |
| `subList(시작, 끝)` | 시작 번호부터 **끝 번호 바로 앞까지** (06장의 `substring`과 같은 규칙) |
| `getOrNull(번호)` | 번호가 있으면 값, 없으면 `null` (25장) |
| `lastIndex` | 마지막 번호. `size - 1`과 같아요. |

## 6. 리스트 더하기와 비교하기

```kotlin
println(listOf(1, 2) + listOf(3))   // [1, 2, 3]   리스트 + 리스트
println(listOf(1, 2) + 4)           // [1, 2, 4]   리스트 + 값
println(listOf(1, 2) == listOf(1, 2))   // true   내용이 같으면 true
```

- `+`는 원래 리스트를 바꾸지 않고, **이어 붙인 새 리스트**를 만들어요. 그래서 `listOf`에도 쓸 수 있어요.
- 리스트의 `==`는 **내용**을 비교해요. (21장에서 배열의 `==`는 `false`가 나왔던 것과 달라요.)

## 7. `split`: 문자열을 잘라 리스트로 ⭐

```kotlin
val fruitText = "사과,바나나,포도"
val fruitList = fruitText.split(",")
println(fruitList)        // [사과, 바나나, 포도]
println(fruitList.size)   // 3
```

`split(구분자)`는 문자열을 구분자 기준으로 잘라서 **`List<String>`** 을 돌려줘요.

### 한 줄에 숫자 여러 개 입력받기

07장에서는 한 줄에 하나씩만 입력받았죠? `split`을 쓰면 한 줄에 여러 개를 받을 수 있어요.

```kotlin
print("숫자 세 개 (띄어쓰기로 구분): ")
val parts = readln().split(" ")   // "10 20 30" → ["10", "20", "30"]
var total = 0
for (part in parts) {
    total += part.toInt()
}
println("합계: $total")            // 합계: 60
```

`split`의 결과는 **문자열** 리스트라서, 계산하려면 하나씩 `toInt()`로 바꿔야 해요. (08장)

## 꼭 기억할 것

1. `listOf(...)`로 만들고, 그냥 `println`해도 내용이 보여요.
2. `first()`, `last()`, `contains()`, `indexOf()`, `isEmpty()`
3. `listOf`는 읽기 전용이에요. 바꾸려면 `mutableListOf`(23장)
4. 자료형은 `List<담긴 자료형>`
5. `take`, `drop`, `subList`로 일부를 꺼내고, `+`로 이어 붙여요. 리스트의 `==`는 내용 비교예요.
6. `문자열.split(구분자)` → `List<String>`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `listOf(...)`에 `add` 사용 | 읽기 전용이라 `add`가 없어요. |
| `fun f(list: List)` | 무엇이 담긴 리스트인지 적어야 해요. → `List<Int>` |
| `fruits.first` | 괄호가 필요해요. → `first()` |
| 빈 리스트에 `first()` | 꺼낼 값이 없어서 에러가 나요. 먼저 `isEmpty()`로 확인하세요. |
| `"10 20".split(" ")` 결과로 바로 계산 | 결과가 문자열 리스트예요. `toInt()`로 바꿔서 계산하세요. |
| `"10  20".split(" ")` (띄어쓰기 두 번) | 사이에 빈 문자열 `""`이 생겨서 `toInt()`가 에러를 내요. 입력할 때 띄어쓰기는 한 번만! |

## 연습 문제 정답

### 연습 1. 리스트 기능 써 보기

```kotlin
val animals = listOf("강아지", "고양이", "토끼", "햄스터")
println(animals)
println("첫 번째: ${animals.first()}")
println("마지막: ${animals.last()}")
println("개수: ${animals.size}")
println("토끼 위치: ${animals.indexOf("토끼")}")
```

### 연습 2. 입력한 과일이 있는지 확인

```kotlin
val fruits = listOf("사과", "바나나", "포도", "딸기")
print("찾을 과일: ")
val name = readln()
if (name in fruits) {
    println("${name}은(는) ${fruits.indexOf(name) + 1}번째에 있어요.")
} else {
    println("${name}은(는) 없어요.")
}
```

### 연습 3. 리스트의 최댓값을 돌려주는 함수

```kotlin
fun findMax(numbers: List<Int>): Int {
    var max = numbers[0]
    for (n in numbers) {
        if (n > max) {
            max = n
        }
    }
    return max
}

fun main() {
    println(findMax(listOf(3, 17, 8, 25, 11)))   // 25
}
```

### 연습 4. 짝수만 세기

```kotlin
val numbers = listOf(4, 7, 10, 13, 16, 19)
var count = 0
for (n in numbers) {
    if (n % 2 == 0) {
        count++
    }
}
println("짝수는 ${count}개")   // 짝수는 3개
```

### 연습 5. `joinToString`으로 꾸며 출력하기

```kotlin
val steps = listOf("재료 준비", "물 끓이기", "면 넣기", "완성")
println(steps.joinToString(" → "))
// 재료 준비 → 물 끓이기 → 면 넣기 → 완성
```

### 연습 6. 시상대에 오를 사람

```kotlin
val ranking = listOf("영희", "민수", "지수", "철수", "수진")
println("시상대: ${ranking.take(3)}")      // 시상대: [영희, 민수, 지수]
println("나머지: ${ranking.drop(3)}")      // 나머지: [철수, 수진]
println("10등: ${ranking.getOrNull(9)}")   // 10등: null
```

### 연습 7. 문장을 단어로 나누기

```kotlin
val sentence = "나는 코틀린을 공부하는 중이에요"
val words = sentence.split(" ")
println("단어 수: ${words.size}")          // 단어 수: 4
println("첫 단어: ${words.first()}")       // 첫 단어: 나는
println("마지막 단어: ${words.last()}")    // 마지막 단어: 중이에요
```

### 연습 8. 한 줄에 점수 여러 개 입력받아 평균 내기

```kotlin
print("점수들 (띄어쓰기로 구분): ")
val parts = readln().split(" ")
var total = 0
for (part in parts) {
    total += part.toInt()
}
println("평균: ${total.toDouble() / parts.size}")
```

`90 80 70`을 입력하면 `평균: 80.0`이 나와요. 몇 개를 입력하든 `parts.size`로 나누니까 코드는 그대로예요.
