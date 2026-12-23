# Chapter 38. 레이아웃 (`Column`, `Row`, `Box`, `Modifier`)

## 이번 장에서 배울 것

- 화면 조각을 **세로·가로·겹쳐서** 배치하기: `Column`, `Row`, `Box`
- 크기, 여백, 배경색을 정하는 **`Modifier`**
- 정렬하기: `Arrangement`, `Alignment`
- 빈 공간 `Spacer`, 카드 모양 `Card`

## 1. 세 가지 기본 상자

37장에서 `Text`를 여러 개 쓰면 같은 자리에 **겹쳐서** 그려졌죠? 어떻게 배치할지 정해 주는 상자가 필요해요.

| 상자 | 배치 방법 | 비유 |
| --- | --- | --- |
| `Column` | 위에서 **아래로** 쌓기 | 책장에 책을 눕혀 쌓기 |
| `Row` | 왼쪽에서 **오른쪽으로** 나란히 | 책장에 책을 세워 꽂기 |
| `Box` | 같은 자리에 **겹쳐** 놓기 | 사진 위에 스티커 붙이기 |

```kotlin
@Composable
fun LayoutDemo() {
    Column {
        Text("첫째 줄")
        Text("둘째 줄")
        Row {
            Text("왼쪽 ")
            Text("가운데 ")
            Text("오른쪽")
        }
    }
}
```

화면 모습:

```
첫째 줄
둘째 줄
왼쪽 가운데 오른쪽
```

`Column` 안에 `Row`를 넣는 것처럼, 상자 안에 상자를 넣어 원하는 모양을 만들어요.

> 💡 `Text("첫째 줄")`처럼 `text =`를 생략해도 돼요. 첫 번째 매개변수라서 순서대로 들어가요. (17장)

## 2. `Modifier`: 크기, 여백, 색

`Modifier`는 화면 조각을 **꾸미는 설정 목록**이에요. 점(`.`)으로 여러 설정을 이어 붙여요.

```kotlin
Text(
    text = "꾸민 글자",
    modifier = Modifier
        .background(Color.Yellow)
        .padding(16.dp)
)
```

| 설정 | 뜻 | 예 |
| --- | --- | --- |
| `.padding(16.dp)` | 안쪽에 **여백** | `padding(8.dp)`, `padding(horizontal = 16.dp)` |
| `.background(Color.Yellow)` | 배경색 | `background(Color.LightGray)` |
| `.size(100.dp)` | 가로·세로 크기 | `size(width = 200.dp, height = 50.dp)` |
| `.fillMaxWidth()` | 가로를 **꽉 채우기** | |
| `.fillMaxSize()` | 화면 전체를 꽉 채우기 | |
| `.height(50.dp)` / `.width(100.dp)` | 높이 / 너비만 | |

> `dp`는 화면 크기에 상관없이 비슷한 크기로 보이게 해 주는 **안드로이드 길이 단위**예요. (글자 크기는 `sp`, 나머지는 `dp`)

### ⚠️ 순서가 중요해요

```kotlin
Modifier.background(Color.Yellow).padding(16.dp)   // 노란 배경 안쪽에 여백 → 노란 부분이 넓어요
Modifier.padding(16.dp).background(Color.Yellow)   // 여백을 먼저 두고 그 안에 노란 배경 → 노란 부분이 좁아요
```

`Modifier`는 **적힌 순서대로** 하나씩 적용돼요. 위에서 아래로 포장지를 한 겹씩 싸는 것과 같아요.

## 3. 정렬하기

### `Column`의 정렬

```kotlin
Column(
    modifier = Modifier.fillMaxSize(),
    verticalArrangement = Arrangement.Center,           // 세로: 가운데로 모으기
    horizontalAlignment = Alignment.CenterHorizontally  // 가로: 가운데 맞추기
) {
    Text("화면 한가운데")
    Text("두 번째 줄")
}
```

### `Row`의 정렬

```kotlin
Row(
    modifier = Modifier.fillMaxWidth(),
    horizontalArrangement = Arrangement.SpaceBetween,   // 가로: 양 끝으로 벌리기
    verticalAlignment = Alignment.CenterVertically      // 세로: 가운데 맞추기
) {
    Text("왼쪽")
    Text("오른쪽")
}
```

| | 쌓는 방향 (Arrangement) | 그 반대 방향 (Alignment) |
| --- | --- | --- |
| `Column` | `verticalArrangement` | `horizontalAlignment` |
| `Row` | `horizontalArrangement` | `verticalAlignment` |

자주 쓰는 `Arrangement` 값:

| 값 | 모습 |
| --- | --- |
| `Arrangement.Top` / `Start` | 앞쪽에 모으기 (기본값) |
| `Arrangement.Center` | 가운데 모으기 |
| `Arrangement.SpaceBetween` | 양 끝에 붙이고 사이를 벌리기 |
| `Arrangement.SpaceEvenly` | 모든 간격을 똑같이 |
| `Arrangement.spacedBy(8.dp)` | 사이사이 8dp씩 띄우기 |

## 4. `Box`: 겹쳐 놓기

```kotlin
Box(
    modifier = Modifier
        .size(150.dp)
        .background(Color.LightGray),
    contentAlignment = Alignment.Center
) {
    Text("가운데 글자")
    Text("오른쪽 아래", modifier = Modifier.align(Alignment.BottomEnd))
}
```

- `contentAlignment` → 안에 든 것들의 기본 위치
- `Modifier.align(...)` → 하나만 다른 위치에 놓기 (`TopStart`, `TopEnd`, `BottomStart`, `BottomEnd`, `Center`...)

## 5. `Spacer`와 `Card`

```kotlin
Column {
    Text("위")
    Spacer(modifier = Modifier.height(24.dp))   // 24dp 빈 공간
    Text("아래")
}
```

```kotlin
Card(modifier = Modifier.padding(16.dp)) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("카드 제목", fontWeight = FontWeight.Bold)
        Text("카드 내용이에요.")
    }
}
```

`Card`는 모서리가 둥글고 살짝 떠 있는 **카드 모양 상자**예요. 목록이나 정보 묶음에 많이 써요.

## 6. 종합: 프로필 카드

```kotlin
@Composable
fun ProfileCard(name: String, job: String) {
    Card(modifier = Modifier.fillMaxWidth().padding(8.dp)) {
        Row(
            modifier = Modifier.padding(16.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(48.dp)
                    .clip(CircleShape)
                    .background(Color(0xFF6200EE)),
                contentAlignment = Alignment.Center
            ) {
                Text(text = name.first().toString(), color = Color.White)
            }
            Spacer(modifier = Modifier.width(16.dp))
            Column {
                Text(text = name, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                Text(text = job, color = Color.Gray)
            }
        }
    }
}
```

화면 모습:

```
┌──────────────────────────────┐
│  (민)   민수                  │
│         안드로이드 개발자       │
└──────────────────────────────┘
```

- `.clip(CircleShape)` → **동그랗게** 잘라요.
- `Color(0xFF6200EE)` → 색을 16진수 코드로 지정해요. (`0xFF` 다음 6자리가 색 코드)
- `name.first()` → 이름의 첫 글자 (`Char`), `toString()`으로 문자열로 바꿔요.

## 실행해 보면

```
┌────────────────────────────┐
│ 첫째 줄                    │
│ 둘째 줄                    │
│ 왼쪽 가운데 오른쪽         │  ← Row: 가로로 붙어서 나와요
│  ┌────────┐                │
│  │배경 먼저│  ← 노란 배경이 넓어요 │
│  └────────┘                │
│     여백 먼저 ← 노란 배경이 글자만큼 │
│ ┌────────────────────────┐ │
│ │ (민)  민수             │ │  ← 보라색 동그라미 + 이름
│ │       안드로이드 개발자 │ │
│ └────────────────────────┘ │
└────────────────────────────┘
```

- "배경 먼저"와 "여백 먼저"의 **노란색 크기 차이**가 Modifier 순서의 차이예요. 직접 눈으로 꼭 비교해 보세요.
- `AlignDemo()`와 `BoxDemo()`는 `setContent`에 넣지 않았어요. `AlignDemo`는 `fillMaxSize()`로 **화면 전체**를 차지해서 다른 것들을 밀어내거든요.
  이 둘은 Android Studio 오른쪽의 **미리보기(Split 또는 Design 탭)** 에서 확인하세요. 실행해 보고 싶으면 `setContent` 안을 `AlignDemo()` 한 줄만 남기고 실행하면 돼요.

## 꼭 기억할 것

1. 세로 `Column`, 가로 `Row`, 겹치기 `Box` — 상자 안에 상자를 넣어 조합해요.
2. `Modifier.padding().background().size()...` — 순서대로 적용돼요.
3. 쌓는 방향은 `Arrangement`, 반대 방향은 `Alignment`
4. 길이는 `dp`, 글자 크기는 `sp`

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `padding(16)` | 단위가 필요해요. → `16.dp` |
| `Column`에 `verticalAlignment` | `Column`은 `verticalArrangement` + `horizontalAlignment`예요. 위 표를 보세요. |
| `Arrangement.Center`를 썼는데 가운데로 안 감 | 상자 크기가 내용만큼만이라 움직일 공간이 없어요. `fillMaxSize()`나 `fillMaxWidth()`를 같이 쓰세요. |
| `Modifier`의 `M`을 소문자로 | 처음 시작은 대문자 `Modifier`, 매개변수 이름은 소문자 `modifier` |
| `dp`, `background` 등이 빨간 글씨 | `Alt + Enter`로 import 하세요. |

## 연습 문제 정답

### 연습 1. 가운데 정렬된 환영 화면

```kotlin
@Composable
fun WelcomeScreen() {
    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Text("환영합니다!", fontSize = 32.sp, fontWeight = FontWeight.Bold)
        Spacer(modifier = Modifier.height(8.dp))
        Text("코틀린 연습장에 오신 걸 환영해요", color = Color.Gray)
    }
}
```

### 연습 2. 양 끝 정렬된 한 줄

```kotlin
@Composable
fun PriceRow(item: String, price: Int) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 8.dp),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(item)
        Text("${price}원", fontWeight = FontWeight.Bold)
    }
}

@Composable
fun Receipt() {
    Column {
        PriceRow("아메리카노", 4000)
        PriceRow("치즈케이크", 6500)
        PriceRow("합계", 10500)
    }
}
```

### 연습 3. 색깔 상자 세 개

```kotlin
@Composable
fun ColorBoxes() {
    Row(
        modifier = Modifier.padding(16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Box(modifier = Modifier.size(80.dp).background(Color.Red))
        Box(modifier = Modifier.size(80.dp).background(Color.Green))
        Box(modifier = Modifier.size(80.dp).background(Color.Blue))
    }
}
```

### 연습 4. 배지가 달린 상자

```kotlin
@Composable
fun BadgeBox() {
    Box(
        modifier = Modifier
            .size(120.dp)
            .background(Color.LightGray),
        contentAlignment = Alignment.Center
    ) {
        Text("알림")
        Box(
            modifier = Modifier
                .align(Alignment.TopEnd)
                .size(28.dp)
                .clip(CircleShape)
                .background(Color.Red),
            contentAlignment = Alignment.Center
        ) {
            Text("3", color = Color.White)
        }
    }
}
```

### 연습 5. (도전) 팀원 목록

```kotlin
@Composable
fun TeamList() {
    Column {
        ProfileCard(name = "민수", job = "안드로이드 개발자")
        ProfileCard(name = "영희", job = "디자이너")
        ProfileCard(name = "철수", job = "백엔드 개발자")
    }
}
```

따라 쓰기에서 만든 `ProfileCard`를 재사용해요. **한 번 만든 화면 조각을 여러 번 쓰는 것**이 Compose의 큰 장점이에요.
