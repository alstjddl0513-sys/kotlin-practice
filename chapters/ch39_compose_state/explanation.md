# Chapter 39. 상태와 버튼 (`remember`, `mutableStateOf`)

## 이번 장에서 배울 것

- 누르면 무언가 일어나는 `Button`
- 바뀌면 화면이 저절로 다시 그려지는 **상태** (`mutableStateOf`)
- 상태를 기억해 두는 `remember`
- 상태에 따라 다른 화면 보여 주기
- 상태를 부모에게 맡기는 **상태 끌어올리기**
- 상태로 **계산한 값**은 따로 상태로 만들지 않기
- 조건에 따라 버튼을 못 누르게 막는 **`enabled`**

## 1. `Button`

```kotlin
Button(onClick = { println("눌렀어요!") }) {
    Text("눌러 보세요")
}
```

| 조각 | 뜻 |
| --- | --- |
| `onClick = { ... }` | 버튼을 **눌렀을 때** 실행할 람다예요. (26장) |
| `{ Text("...") }` | 버튼 **안에 그릴 내용**이에요. 뒤에 붙이는 람다예요. |

> `println`은 화면이 아니라 Android Studio 아래쪽 **Logcat** 창에 찍혀요. 화면을 바꾸려면 **상태**가 필요해요.

## 2. 왜 그냥 변수로는 안 될까?

```kotlin
@Composable
fun BrokenCounter() {
    var count = 0
    Column {
        Text("눌린 횟수: $count")
        Button(onClick = { count++ }) {
            Text("+1")
        }
    }
}
```

버튼을 아무리 눌러도 화면은 계속 **0**이에요. 😢

Compose 화면은 이렇게 동작해요.

1. `@Composable` 함수를 실행해서 화면을 **그려요**.
2. 그다음엔 **"다시 그려야 할 이유"가 생길 때만** 함수를 다시 실행해요. (이걸 **리컴포지션**이라고 해요)

그냥 `var count`는 값이 바뀌어도 Compose에게 알려 주지 않아요. 그래서 다시 그려지지 않아요.

## 3. `mutableStateOf` + `remember` ⭐

```kotlin
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }

    Column {
        Text("눌린 횟수: $count", fontSize = 24.sp)
        Button(onClick = { count++ }) {
            Text("+1")
        }
    }
}
```

이제 누를 때마다 숫자가 올라가요! 🎉

### 해석

| 조각 | 뜻 |
| --- | --- |
| `mutableStateOf(0)` | 처음 값이 0인 **상태**를 만들어요. 상태는 값이 바뀌면 **Compose에게 "다시 그려 줘!"라고 알려요.** |
| `remember { ... }` | 다시 그릴 때마다 처음부터 새로 만들지 말고, **만들어 둔 걸 기억해 둬**라는 뜻이에요. |
| `var count by ...` | `by`를 쓰면 상태를 **평범한 변수처럼** `count`, `count++`로 쓸 수 있어요. |

### 흐름 따라가기

1. 처음 그릴 때: `count`는 0 → 화면에 "눌린 횟수: 0"
2. 버튼 클릭 → `count++` → 상태가 1로 바뀜 → Compose에게 알림
3. Compose가 `Counter()`를 **다시 실행** → `remember` 덕분에 `count`는 1 그대로 → 화면에 "눌린 횟수: 1"

### `remember`가 없으면?

```kotlin
var count by mutableStateOf(0)   // remember 없음 (빨간 줄로 경고가 떠요)
```

다시 그릴 때마다 `mutableStateOf(0)`이 **새로** 만들어져서 계속 0으로 돌아가요.
**상태는 항상 `remember`와 함께** 쓴다고 기억하세요.

> ⚠️ `by`를 쓰려면 import 두 줄이 필요해요. 빨간 줄이 생기면 `Alt + Enter`를 누르세요.
> ```kotlin
> import androidx.compose.runtime.getValue
> import androidx.compose.runtime.setValue
> ```

## 4. 상태에 따라 다른 화면 보여 주기

`@Composable` 함수 안에서도 `if`, `when`을 그대로 쓸 수 있어요.

```kotlin
@Composable
fun LightSwitch() {
    var isOn by remember { mutableStateOf(false) }

    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Box(
            modifier = Modifier
                .size(120.dp)
                .background(if (isOn) Color.Yellow else Color.DarkGray)
        )
        Spacer(modifier = Modifier.height(16.dp))
        Text(if (isOn) "불이 켜졌어요" else "불이 꺼졌어요")
        Button(onClick = { isOn = !isOn }) {
            Text(if (isOn) "끄기" else "켜기")
        }
    }
}
```

- `isOn = !isOn` → `true`면 `false`로, `false`면 `true`로 뒤집어요. (09장 `!`)
- `if (isOn) Color.Yellow else Color.DarkGray` → `if` 식(11장)으로 색을 골라요.

### 조건에 따라 보이고 숨기기

```kotlin
var showDetail by remember { mutableStateOf(false) }

Column {
    Button(onClick = { showDetail = !showDetail }) {
        Text(if (showDetail) "접기" else "자세히 보기")
    }
    if (showDetail) {
        Text("숨겨져 있던 자세한 내용이에요!")
    }
}
```

`if`가 거짓이면 그 안의 `Text`는 **화면에 아예 없어요.**

## 5. 여러 종류의 버튼

| 버튼 | 모습 |
| --- | --- |
| `Button` | 색이 채워진 기본 버튼 |
| `OutlinedButton` | 테두리만 있는 버튼 |
| `TextButton` | 글자만 있는 버튼 |

```kotlin
Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
    Button(onClick = { }) { Text("확인") }
    OutlinedButton(onClick = { }) { Text("취소") }
    TextButton(onClick = { }) { Text("나중에") }
}
```

## 6. 상태 끌어올리기: 상태는 부모가 가지고 있기

수량을 고르는 `-`, `+` 버튼 묶음을 만들어서 여러 곳에서 쓰고 싶다고 해 볼게요.
이때 **상태는 부모가 가지고**, 버튼 묶음은 "보여 주기"와 "눌렸다고 알리기"만 하게 만들어요.

```kotlin
@Composable
fun QuantityStepper(quantity: Int, onMinus: () -> Unit, onPlus: () -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        OutlinedButton(onClick = onMinus) { Text("-") }
        Text(text = "$quantity", fontSize = 20.sp, modifier = Modifier.padding(horizontal = 16.dp))
        OutlinedButton(onClick = onPlus) { Text("+") }
    }
}

@Composable
fun CoffeeOrder() {
    var quantity by remember { mutableStateOf(1) }
    val price = 4500
    val total = price * quantity

    Column {
        Text("아메리카노 ${price}원")
        QuantityStepper(
            quantity = quantity,
            onMinus = { if (quantity > 1) quantity-- },
            onPlus = { quantity++ }
        )
        Text("합계: ${total}원", fontSize = 20.sp)
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `quantity: Int` | 보여 줄 값을 **받기만** 해요. `QuantityStepper` 안에는 상태가 없어요. |
| `onMinus: () -> Unit` | "눌렸어요"라고 **알릴 함수**를 받아요. (26장 함수 자료형) |
| `onClick = onMinus` | 버튼이 눌리면 받은 함수를 그대로 실행해요. |
| `CoffeeOrder`의 `quantity` | 진짜 상태는 **부모**에 있어요. 바꾸는 규칙(`1` 아래로 안 내려감)도 부모가 정해요. |

이렇게 상태를 위(부모)로 올리는 것을 **상태 끌어올리기**라고 해요.

- 상태가 부모에 있으니까, 부모가 그 값으로 **합계**도 바로 보여 줄 수 있어요.
- `QuantityStepper`는 커피든 케이크든 **어디서나 다시 쓸 수 있어요.** 규칙은 쓰는 쪽이 정하니까요.
- 43~44장의 ViewModel도 같은 생각이에요. 화면은 보여 주고 알리기만, 데이터와 규칙은 다른 곳에서.

## 7. 계산할 수 있는 값은 상태로 만들지 않아요

위 예제의 `total`은 `remember { mutableStateOf(...) }`가 아니라 그냥 `val`이에요.

```kotlin
val total = price * quantity
```

- `quantity`가 바뀌면 Compose가 `CoffeeOrder()`를 다시 실행해요. 그때 `total`도 **새로 계산**돼요.
- 그래서 `total`을 따로 상태로 만들 필요가 없어요. 오히려 따로 만들면 `quantity`를 바꿀 때마다 `total`도 **같이 바꿔 줘야 해서** 깜빡하기 쉬워요.

> 💡 규칙: **바뀌는 원래 값만 상태로**, 그 값으로 계산할 수 있는 건 그냥 `val`로.

## 8. `enabled`: 버튼 못 누르게 막기

```kotlin
@Composable
fun VoteBox() {
    var votesLeft by remember { mutableStateOf(3) }

    Column {
        Text("남은 투표권: $votesLeft")
        Button(onClick = { votesLeft-- }, enabled = votesLeft > 0) {
            Text(if (votesLeft > 0) "투표하기" else "투표 끝")
        }
    }
}
```

- `enabled = votesLeft > 0` → 투표권이 남아 있을 때만 누를 수 있어요.
- `false`가 되면 버튼이 **흐릿해지고** 눌러도 아무 일도 일어나지 않아요.
- "누르면 안내 문구 띄우기"보다, 처음부터 **못 누르게** 막는 게 사용자에게 더 친절할 때가 많아요.

## 실행해 보면

처음 화면과, 버튼을 몇 번 눌러 본 뒤의 화면이에요.

```
[처음]                          [버튼을 누른 뒤]
고장 난 카운터: 0               고장 난 카운터: 0     ← 3번 눌러도 0!
[+1 (안 바뀌어요)]              [+1 (안 바뀌어요)]
눌린 횟수: 0                    눌린 횟수: 3          ← 누른 만큼 올라가요
[+1]                            [+1]
┌──────┐ ← 회색                 ┌──────┐ ← 노란색
└──────┘                        └──────┘
 불이 꺼졌어요                   불이 켜졌어요
 [켜기]                          [끄기]
[자세히 보기]                   [접기]
                                숨겨져 있던 자세한 내용이에요!
[확인] (취소) 나중에            [확인] (취소) 나중에
```

- **고장 난 카운터**는 아무리 눌러도 0이에요. 값(`count`)은 속으로 바뀌지만 Compose가 모르니 화면을 다시 그리지 않아요.
- `remember { mutableStateOf(0) }`를 쓴 카운터는 누를 때마다 바로 바뀌어요. 이 **차이를 직접 눌러서** 느껴 보는 게 이 장의 핵심이에요.
- 마지막 줄은 버튼 세 종류예요: 꽉 찬 `Button`, 테두리만 있는 `OutlinedButton`, 글자만 있는 `TextButton`.

## 꼭 기억할 것

1. 버튼: `Button(onClick = { 할 일 }) { Text("글자") }`
2. 화면을 바꾸는 값은 `var 이름 by remember { mutableStateOf(처음값) }`
3. 상태가 바뀌면 Compose가 화면을 **저절로 다시 그려요**.
4. `@Composable` 안에서 `if`로 상태에 따라 다른 화면을 보여 줄 수 있어요.
5. 상태 끌어올리기: 상태는 부모가, 자식은 값(`Int`)과 알림 함수(`() -> Unit`)만 받아요.
6. 상태로 계산할 수 있는 값은 상태로 만들지 말고 그냥 `val`로 계산해요.
7. `Button(onClick = { }, enabled = 조건)` → 조건이 `false`면 못 눌러요.

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| 그냥 `var count = 0` | 화면이 안 바뀌어요. → `var count by remember { mutableStateOf(0) }` |
| `remember` 없이 `mutableStateOf` | 다시 그릴 때마다 처음 값으로 돌아가요. |
| `by`에 빨간 줄 (`getValue`...) | `Alt + Enter`로 `getValue`, `setValue`를 import 하세요. |
| `val count by remember { ... }` | 값을 바꿔야 하니 `var`예요. |
| `Button(onClick = count++)` | `onClick`에는 람다를 넘겨요. → `onClick = { count++ }` |
| 자식 Composable 안에서 `quantity++` | 받은 값(`Int`)은 `val`이라 못 바꿔요. 부모에게 알리는 함수(`onPlus()`)를 부르세요. |
| `onClick = onPlus()` | 괄호를 붙이면 지금 바로 실행돼요. 함수 자체를 넘기려면 `onClick = onPlus` |
| 합계를 따로 `var total by remember { ... }`로 만듦 | `quantity`를 바꿀 때마다 같이 바꿔야 해서 틀리기 쉬워요. `val total = price * quantity` |

## 연습 문제 정답

### 연습 1. 더하기·빼기·초기화 카운터

```kotlin
@Composable
fun FullCounter() {
    var count by remember { mutableStateOf(0) }

    Column(
        modifier = Modifier.padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("$count", fontSize = 48.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { count-- }) { Text("-1") }
            Button(onClick = { count++ }) { Text("+1") }
            OutlinedButton(onClick = { count = 0 }) { Text("초기화") }
        }
    }
}
```

### 연습 2. 좋아요 버튼

```kotlin
@Composable
fun LikeButton() {
    var liked by remember { mutableStateOf(false) }
    var likeCount by remember { mutableStateOf(10) }

    Button(onClick = {
        if (liked) {
            likeCount--
        } else {
            likeCount++
        }
        liked = !liked
    }) {
        Text(if (liked) "♥ 좋아요 $likeCount" else "♡ 좋아요 $likeCount")
    }
}
```

### 연습 3. 0 아래로 내려가지 않는 카운터

```kotlin
@Composable
fun SafeCounter() {
    var count by remember { mutableStateOf(0) }

    Column(modifier = Modifier.padding(16.dp)) {
        Text("장바구니: ${count}개", fontSize = 24.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { if (count > 0) count-- }, enabled = count > 0) {
                Text("빼기")
            }
            Button(onClick = { count++ }) {
                Text("담기")
            }
        }
        if (count >= 5) {
            Text("많이 담으셨네요!", color = Color.Red)
        }
    }
}
```

`enabled = count > 0` → 조건이 거짓이면 버튼이 **회색으로 비활성화**돼서 누를 수 없어요.

### 연습 4. (도전) 신호등

```kotlin
@Composable
fun TrafficLightScreen() {
    var step by remember { mutableStateOf(0) }   // 0: 빨강, 1: 초록, 2: 노랑

    val color = when (step) {
        0 -> Color.Red
        1 -> Color.Green
        else -> Color.Yellow
    }
    val message = when (step) {
        0 -> "멈추세요"
        1 -> "건너세요"
        else -> "조심하세요"
    }

    Column(
        modifier = Modifier.padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(100.dp)
                .clip(CircleShape)
                .background(color)
        )
        Text(message, fontSize = 24.sp)
        Button(onClick = { step = (step + 1) % 3 }) {
            Text("다음 신호")
        }
    }
}
```

`(step + 1) % 3` → 0 → 1 → 2 → 0 → ... 으로 돌아가요. (05장 나머지 연산)

### 연습 5. 상태를 끌어올린 좋아요 버튼

```kotlin
@Composable
fun LikeToggle(liked: Boolean, onToggle: () -> Unit) {
    OutlinedButton(onClick = onToggle) {
        Text(if (liked) "♥ 좋아요 취소" else "♡ 좋아요")
    }
}

@Composable
fun PostScreen() {
    var liked by remember { mutableStateOf(false) }

    Column {
        Text("오늘의 코틀린 글")
        LikeToggle(liked = liked, onToggle = { liked = !liked })
        Text(if (liked) "이 글을 좋아해요" else "아직 좋아요를 누르지 않았어요", color = Color.Gray)
    }
}
```

`liked` 상태가 부모(`PostScreen`)에 있어서, 버튼 글자와 아래 안내 문구가 **같은 값**을 보고 함께 바뀌어요.

### 연습 6. `QuantityStepper` 두 번 쓰기

```kotlin
@Composable
fun TicketScreen() {
    var adults by remember { mutableStateOf(1) }
    var kids by remember { mutableStateOf(0) }
    val total = adults * 10000 + kids * 5000

    Column {
        Text("어른 (10000원)")
        QuantityStepper(quantity = adults, onMinus = { if (adults > 0) adults-- }, onPlus = { adults++ })
        Text("어린이 (5000원)")
        QuantityStepper(quantity = kids, onMinus = { if (kids > 0) kids-- }, onPlus = { kids++ })
        Text("합계: ${total}원", fontSize = 20.sp)
    }
}
```

같은 `QuantityStepper`를 두 번 썼지만 각자 **다른 상태**와 연결돼 있어요. 합계는 두 상태로 계산한 `val`이에요.

> 연습장에서는 따라 쓰기 8에서 이미 `QuantityStepper`를 만들었으니 `TicketScreen`만 만드세요.

### 연습 7. 동의해야 누를 수 있는 버튼

```kotlin
@Composable
fun AgreeScreen() {
    var agreed by remember { mutableStateOf(false) }
    var started by remember { mutableStateOf(false) }

    Column {
        TextButton(onClick = { agreed = !agreed }) {
            Text(if (agreed) "☑ 약관에 동의합니다" else "☐ 약관에 동의합니다")
        }
        Button(onClick = { started = true }, enabled = agreed) {
            Text("시작하기")
        }
        if (started) {
            Text("환영합니다!")
        }
    }
}
```

동의하기 전에는 `시작하기` 버튼이 흐릿해서 눌러도 반응이 없어요.
