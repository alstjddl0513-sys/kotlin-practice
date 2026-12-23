# Chapter 24. `Set`과 `Map`

## 이번 장에서 배울 것

- 중복 없이 모으는 **Set**(집합)
- 이름표(키)로 값을 찾는 **Map**(사전)
- 두 Set의 공통·합친·뺀 부분 (`intersect`, `union`, `subtract`)
- Map에서 `in`은 **키**를 확인한다는 것
- `split` + Map으로 단어 수 세기

## 한눈에 비교

| | List | Set | Map |
| --- | --- | --- | --- |
| 비유 | 줄 서기 | 출석부 (같은 사람은 한 번만) | 사전 (단어 → 뜻) |
| 중복 | 허용 | **허용 안 함** | 키는 중복 안 됨 |
| 꺼내는 법 | 번호로 `list[0]` | 번호 없음 | **키로** `map["사과"]` |
| 만들기 | `listOf` | `setOf` | `mapOf` |

## 1. Set: 중복 없는 모음

```kotlin
val numbers = setOf(1, 2, 2, 3, 3, 3)
println(numbers)        // [1, 2, 3]   ← 중복이 저절로 사라져요
println(numbers.size)   // 3
println(2 in numbers)   // true
```

### 바꿀 수 있는 Set

```kotlin
val visitors = mutableSetOf<String>()
visitors.add("민수")
visitors.add("영희")
visitors.add("민수")      // 이미 있어서 추가되지 않아요
println(visitors)         // [민수, 영희]
visitors.remove("영희")
println(visitors)         // [민수]
```

### 리스트의 중복 없애기

```kotlin
val list = listOf("사과", "바나나", "사과", "포도", "바나나")
val unique = list.toSet()
println(unique)   // [사과, 바나나, 포도]
```

> Set은 "들어 있나?"(`in`)를 확인하거나 **중복을 없앨 때** 주로 써요.
> 순서대로 번호로 꺼내는 기능(`set[0]`)은 없어요.

## 2. Map: 키로 값 찾기 ⭐

사전에서 "apple"을 찾으면 "사과"가 나오듯, Map은 **키(key)** 로 **값(value)** 을 찾아요.

```kotlin
val prices = mapOf("김밥" to 3000, "라면" to 4000, "떡볶이" to 5000)

println(prices["라면"])   // 4000
println(prices)           // {김밥=3000, 라면=4000, 떡볶이=5000}
println(prices.size)      // 3
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `"김밥" to 3000` | 키 `"김밥"`과 값 `3000`을 **한 쌍**으로 묶어요. |
| `mapOf(쌍, 쌍, ...)` | 쌍들을 모아서 Map을 만들어요. |
| `prices["라면"]` | 키 `"라면"`에 해당하는 값을 꺼내요. |

```
    키          값
  "김밥"  →   3000
  "라면"  →   4000
 "떡볶이" →   5000
```

### 없는 키를 찾으면?

```kotlin
println(prices["피자"])   // null
```

`null`은 "**값이 없음**"이라는 뜻이에요. null은 바로 다음 장(25장)에서 자세히 배워요.

### Map의 기능들

```kotlin
println(prices.containsKey("김밥"))   // true    이 키가 있나?
println(prices.keys)                  // [김밥, 라면, 떡볶이]   키 모음
println(prices.values)                // [3000, 4000, 5000]    값 모음
```

### 반복문으로 하나씩 꺼내기

```kotlin
for ((menu, price) in prices) {
    println("$menu: ${price}원")
}
```

실행 결과:

```
김밥: 3000원
라면: 4000원
떡볶이: 5000원
```

`(menu, price)`처럼 괄호로 두 변수를 쓰면, 한 쌍의 **키는 `menu`에, 값은 `price`에** 나눠 담아 줘요.

## 3. 바꿀 수 있는 Map

```kotlin
val stock = mutableMapOf("사과" to 10, "배" to 5)

stock["귤"] = 20          // 새 키 추가
stock["사과"] = 7         // 있는 키면 값을 바꿔요
stock.remove("배")        // 키로 지우기

println(stock)            // {사과=7, 귤=20}
```

| 쓰는 법 | 하는 일 |
| --- | --- |
| `map[키] = 값` | 키가 없으면 **추가**, 있으면 값을 **바꿔요**. |
| `map.remove(키)` | 그 키와 값을 지워요. |

### 활용: 개수 세기

```kotlin
val votes = listOf("짜장", "짬뽕", "짜장", "짜장", "짬뽕")
val count = mutableMapOf<String, Int>()

for (vote in votes) {
    count[vote] = count.getOrDefault(vote, 0) + 1
}
println(count)   // {짜장=3, 짬뽕=2}
```

- `mutableMapOf<String, Int>()` → 키는 `String`, 값은 `Int`인 빈 Map
- `getOrDefault(vote, 0)` → 키가 있으면 그 값, **없으면 0**을 돌려줘요.
- 그래서 처음 나온 메뉴는 0 + 1 = 1, 다시 나오면 1 + 1 = 2...

## 4. 두 Set 비교하기: 공통, 합치기, 빼기

```kotlin
val myHobbies = setOf("축구", "독서", "게임")
val yourHobbies = setOf("게임", "요리", "축구")

println(myHobbies intersect yourHobbies)   // [축구, 게임]               둘 다 있는 것
println(myHobbies union yourHobbies)       // [축구, 독서, 게임, 요리]   합친 것 (중복 없이)
println(myHobbies subtract yourHobbies)    // [독서]                     나한테만 있는 것
```

| 쓰는 법 | 뜻 | 그림 |
| --- | --- | --- |
| `a intersect b` | 교집합: 둘 다 있는 것 | 두 원이 겹친 부분 |
| `a union b` | 합집합: 어느 쪽이든 있는 것 | 두 원 전체 |
| `a subtract b` | 차집합: `a`에만 있는 것 | `a` 원에서 겹친 부분을 뺀 것 |

`intersect`처럼 점(`.`)과 괄호 없이 **단어를 가운데 끼워** 쓰는 모양은 13장의 `1 until 5`, `5 downTo 1`과 같아요.

## 5. Map에서 `in`은 키를 확인해요

```kotlin
println("김밥" in prices)          // true   ← "김밥"이라는 **키**가 있나?
println(3000 in prices.values)     // true   ← 값에서 찾으려면 values 에서
```

`키 in map`은 `map.containsKey(키)`와 같은 뜻이에요. 값을 찾고 싶으면 `in map.values`라고 써요.

## 6. `split` 과 Map 으로 단어 수 세기 ⭐

22장의 `split`과 위에서 배운 "개수 세기"를 합치면, 문장 속 단어가 몇 번씩 나오는지 셀 수 있어요.

```kotlin
val sentence = "나는 사과 너는 사과 우리는 배"
val wordCount = mutableMapOf<String, Int>()

for (word in sentence.split(" ")) {
    wordCount[word] = wordCount.getOrDefault(word, 0) + 1
}
println(wordCount)   // {나는=1, 사과=2, 너는=1, 우리는=1, 배=1}
```

> 💡 `mapOf`, `setOf`는 **넣은 순서를 기억**해요. 그래서 출력도 넣은 순서대로 나와요.

## 꼭 기억할 것

1. Set: `setOf` — 중복 없음, `in`으로 확인
2. Map: `mapOf(키 to 값)` — `map[키]`로 꺼내요. 없으면 `null`
3. Map 반복: `for ((키, 값) in map)`
4. 바꾸려면 `mutableSetOf`, `mutableMapOf`
5. Set 비교: `intersect`(공통), `union`(합치기), `subtract`(빼기)
6. `키 in map`은 키를 확인해요. 값은 `in map.values`

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `mapOf("김밥" = 3000)` | 쌍은 `to`로 묶어요. → `"김밥" to 3000` |
| `prices[0]` | Map은 번호가 아니라 **키**로 꺼내요. |
| `set[0]` | Set에는 번호가 없어요. |
| `mutableMapOf()` (빈 Map) | 자료형을 알려 줘야 해요. → `mutableMapOf<String, Int>()` |
| `for (menu, price in prices)` | 두 변수는 괄호로 묶어야 해요. → `for ((menu, price) in prices)` |
| `3000 in prices` 로 값 찾기 | Map의 `in`은 키를 봐요. 값은 `3000 in prices.values` |

## 연습 문제 정답

### 연습 1. 중복 없는 출석부

```kotlin
val names = listOf("민수", "영희", "철수", "민수", "영희", "지수")
val attendance = names.toSet()
println(attendance)                  // [민수, 영희, 철수, 지수]
println("출석 인원: ${attendance.size}명")
```

### 연습 2. 영어 단어장

```kotlin
val dictionary = mapOf("apple" to "사과", "banana" to "바나나", "grape" to "포도")
print("영어 단어: ")
val word = readln()
if (dictionary.containsKey(word)) {
    println("$word = ${dictionary[word]}")
} else {
    println("단어장에 없는 단어예요.")
}
```

### 연습 3. 메뉴판 출력과 총 가격

```kotlin
val menu = mapOf("아메리카노" to 4000, "라떼" to 4500, "케이크" to 6000)
var total = 0
for ((name, price) in menu) {
    println("$name ..... ${price}원")
    total += price
}
println("전부 시키면 ${total}원")   // 전부 시키면 14500원
```

### 연습 4. 재고 관리

```kotlin
val stock = mutableMapOf("연필" to 10, "지우개" to 5)
stock["공책"] = 8
stock["연필"] = stock.getOrDefault("연필", 0) - 3
stock.remove("지우개")
println(stock)   // {연필=7, 공책=8}
```

### 연습 5. (도전) 글자 수 세기

```kotlin
val text = "banana"
val count = mutableMapOf<Char, Int>()
for (ch in text) {
    count[ch] = count.getOrDefault(ch, 0) + 1
}
println(count)   // {b=1, a=3, n=2}
```

### 연습 6. 두 반의 취미 비교

```kotlin
val classA = setOf("축구", "독서", "게임", "그림")
val classB = setOf("게임", "요리", "축구", "노래")

println("두 반 모두: ${classA intersect classB}")   // [축구, 게임]
println("전체 취미: ${classA union classB}")        // [축구, 독서, 게임, 그림, 요리, 노래]
println("A반에만: ${classA subtract classB}")       // [독서, 그림]
```

### 연습 7. 성적표에서 1등 찾기

```kotlin
val scores = mapOf("민수" to 82, "영희" to 95, "철수" to 70)
var bestName = ""
var bestScore = 0
for ((name, score) in scores) {
    if (score > bestScore) {
        bestName = name
        bestScore = score
    }
}
println("1등: $bestName (${bestScore}점)")   // 1등: 영희 (95점)
```

### 연습 8. 문장 속 단어 세기

```kotlin
print("문장: ")
val sentence = readln()
val wordCount = mutableMapOf<String, Int>()
for (word in sentence.split(" ")) {
    wordCount[word] = wordCount.getOrDefault(word, 0) + 1
}
for ((word, n) in wordCount) {
    println("$word: ${n}번")
}
```

`오늘 날씨 좋다 오늘 기분 좋다`를 입력하면 `오늘: 2번`, `날씨: 1번`, `좋다: 2번`, `기분: 1번`이 나와요.
