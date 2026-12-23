# Chapter 22. 리스트 (`List`)

## 이번 장에서 배울 것

- 값 여러 개를 순서대로 담는 **리스트**
- 리스트가 가진 편리한 기능들 (`first`, `last`, `contains`, `indexOf`...)
- 배열과 리스트의 차이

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

## 꼭 기억할 것

1. `listOf(...)`로 만들고, 그냥 `println`해도 내용이 보여요.
2. `first()`, `last()`, `contains()`, `indexOf()`, `isEmpty()`
3. `listOf`는 읽기 전용이에요. 바꾸려면 `mutableListOf`(23장)
4. 자료형은 `List<담긴 자료형>`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `listOf(...)`에 `add` 사용 | 읽기 전용이라 `add`가 없어요. |
| `fun f(list: List)` | 무엇이 담긴 리스트인지 적어야 해요. → `List<Int>` |
| `fruits.first` | 괄호가 필요해요. → `first()` |
| 빈 리스트에 `first()` | 꺼낼 값이 없어서 에러가 나요. 먼저 `isEmpty()`로 확인하세요. |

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
