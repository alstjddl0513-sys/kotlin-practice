# Chapter 41. 리스트 화면 (`LazyColumn`)

## 이번 장에서 배울 것

- 많은 항목을 스크롤해서 보여 주는 **`LazyColumn`**
- 리스트(22장)와 `data class`(29장)로 목록 화면 만들기
- 항목 **추가·삭제**가 화면에 바로 반영되는 `mutableStateListOf`
- 항목 클릭하기 `clickable`
- 번호와 함께 그리는 `itemsIndexed`
- 빈 목록 안내, 항목 사이 간격 `contentPadding`·`spacedBy`
- 가로로 스크롤되는 목록 `LazyRow`

## 1. `LazyColumn`이 왜 필요할까?

연락처 1000개를 `Column` 안에 `for`로 그리면, 화면에 안 보이는 999개까지 **전부 한꺼번에** 만들어서 느려져요.
`LazyColumn`은 **지금 화면에 보이는 것만** 만들고, 스크롤하면 그때그때 만들어요. 그래서 이름이 Lazy(게으른)예요.

카카오톡 채팅 목록, 인스타그램 피드 같은 화면이 모두 이런 방식이에요.

## 2. 기본 사용법

```kotlin
@Composable
fun FruitList() {
    val fruits = listOf("사과", "바나나", "포도", "딸기", "수박", "참외", "복숭아", "자두")

    LazyColumn {
        items(fruits) { fruit ->
            Text(text = fruit, fontSize = 24.sp, modifier = Modifier.padding(16.dp))
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `LazyColumn { }` | 스크롤되는 세로 목록이에요. |
| `items(fruits) { fruit -> ... }` | 리스트의 항목마다 중괄호 안을 실행해서 **한 줄씩** 그려요. 13장의 `for (fruit in fruits)`와 비슷해요. |

> `items`에 빨간 줄이 생기면 `Alt + Enter`로 `androidx.compose.foundation.lazy.items`를 import 하세요.

### 한 줄짜리 항목 추가하기: `item`

```kotlin
LazyColumn {
    item {
        Text("과일 목록", fontSize = 28.sp, fontWeight = FontWeight.Bold)
    }
    items(fruits) { fruit ->
        Text(fruit)
    }
}
```

`item { }`은 항목 **하나**, `items(리스트) { }`는 리스트 **전체**를 그려요. 섞어 쓸 수 있어요.

## 3. `data class`로 예쁜 목록 만들기

```kotlin
data class Contact(val name: String, val phone: String)

@Composable
fun ContactItem(contact: Contact) {
    Card(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp)) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(contact.name, fontWeight = FontWeight.Bold, fontSize = 18.sp)
            Text(contact.phone, color = Color.Gray)
        }
    }
}

@Composable
fun ContactList() {
    val contacts = listOf(
        Contact("김민수", "010-1111-2222"),
        Contact("이영희", "010-3333-4444"),
        Contact("박철수", "010-5555-6666")
    )

    LazyColumn {
        items(contacts) { contact ->
            ContactItem(contact)
        }
    }
}
```

**한 줄을 그리는 Composable**(`ContactItem`)을 따로 만들고, `LazyColumn`에서 그걸 반복해요. 이게 목록 화면의 기본 모양이에요.

## 4. 추가·삭제되는 목록: `mutableStateListOf` ⭐

39장에서 `mutableStateOf`는 값이 바뀌면 화면을 다시 그렸죠? 리스트는 **`mutableStateListOf`** 를 써요.

```kotlin
@Composable
fun ShoppingList() {
    val items = remember { mutableStateListOf("우유", "계란") }
    var input by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = input,
                onValueChange = { input = it },
                label = { Text("살 것") },
                modifier = Modifier.weight(1f)
            )
            Button(
                onClick = {
                    items.add(input)
                    input = ""
                },
                enabled = input.isNotBlank()
            ) {
                Text("추가")
            }
        }

        LazyColumn {
            items(items) { item ->
                Row(
                    modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(item, fontSize = 20.sp)
                    TextButton(onClick = { items.remove(item) }) {
                        Text("삭제")
                    }
                }
            }
        }
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `remember { mutableStateListOf("우유", "계란") }` | 23장 `mutableListOf`의 **상태 버전**이에요. `add`, `remove`를 하면 화면이 저절로 바뀌어요. |
| `items.add(input)` | 리스트에 추가 → 목록에 바로 나타나요. |
| `items.remove(item)` | 리스트에서 삭제 → 목록에서 바로 사라져요. |
| `Modifier.weight(1f)` | `Row`에서 **남는 공간을 모두** 차지해요. 입력 칸은 넓게, 버튼은 필요한 만큼만. |

> ⚠️ 그냥 `mutableListOf`를 쓰면 `add`를 해도 Compose가 모르기 때문에 **화면이 안 바뀌어요.** 39장의 "고장 난 카운터"와 같은 이유예요.

## 5. 항목 클릭하기

```kotlin
var selected by remember { mutableStateOf("") }

LazyColumn {
    items(fruits) { fruit ->
        Text(
            text = fruit,
            modifier = Modifier
                .fillMaxWidth()
                .clickable { selected = fruit }
                .background(if (fruit == selected) Color(0xFFE3F2FD) else Color.Transparent)
                .padding(16.dp)
        )
    }
}
```

`Modifier.clickable { }` → 버튼이 아닌 것도 **누를 수 있게** 해 줘요. 고른 항목은 배경색을 바꿔 표시해요.

## 6. `itemsIndexed`: 몇 번째인지도 함께

`items`는 항목만 알려 줘요. **몇 번째인지**도 필요하면 `itemsIndexed`를 써요.

```kotlin
@Composable
fun RankingList() {
    val players = listOf("민수", "영희", "철수", "지수")

    LazyColumn {
        itemsIndexed(players) { index, player ->
            Text(
                text = "${index + 1}위  $player",
                fontSize = 20.sp,
                modifier = Modifier.padding(12.dp)
            )
        }
    }
}
```

화면 모습:

```
1위  민수
2위  영희
3위  철수
4위  지수
```

- 람다가 `index`, `player` **두 개**를 받아요. `index`는 0부터 시작해서 `index + 1`로 순위를 만들었어요.
- 27장의 `forEachIndexed { index, item -> }`와 같은 모양이에요.
- import: `androidx.compose.foundation.lazy.itemsIndexed`

## 7. 빈 목록 안내와 항목 사이 간격

목록이 비어 있으면 화면이 텅 비어서 사용자가 "고장 났나?" 하고 생각할 수 있어요. **안내 문구**를 보여 주면 친절해요.

```kotlin
@Composable
fun MemoBoard() {
    val memos = remember { mutableStateListOf<String>() }

    Column {
        Button(onClick = { memos.add("메모 ${memos.size + 1}") }) {
            Text("메모 추가")
        }
        if (memos.isEmpty()) {
            Text(
                text = "아직 메모가 없어요. 위 버튼을 눌러 보세요!",
                color = Color.Gray,
                modifier = Modifier.padding(16.dp)
            )
        } else {
            LazyColumn(
                contentPadding = PaddingValues(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                items(memos) { memo ->
                    Card(modifier = Modifier.fillMaxWidth()) {
                        Text(text = memo, modifier = Modifier.padding(16.dp))
                    }
                }
            }
        }
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `mutableStateListOf<String>()` | 처음에 비어 있으면 무슨 자료형을 담을지 `<String>`으로 알려 줘요. (23장 `mutableListOf<String>()`과 같아요) |
| `if (memos.isEmpty())` | 비었으면 안내 문구, 아니면 목록을 그려요. 메모를 추가하는 순간 안내가 사라지고 목록이 나타나요. |
| `contentPadding = PaddingValues(16.dp)` | 목록 **전체의 바깥 여백**이에요. 스크롤해도 첫 항목 위, 마지막 항목 아래에 여백이 유지돼요. |
| `verticalArrangement = Arrangement.spacedBy(8.dp)` | 항목 **사이사이** 8dp씩 띄워요. (38장) |

## 8. `LazyRow`: 가로로 스크롤되는 목록

쇼핑 앱의 카테고리나 사진 줄처럼 **옆으로 미는** 목록은 `LazyRow`예요. 쓰는 법은 `LazyColumn`과 똑같아요.

```kotlin
@Composable
fun CategoryRow() {
    val categories = listOf("전체", "한식", "중식", "일식", "양식", "분식", "카페", "디저트")

    LazyRow(
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        items(categories) { category ->
            Card {
                Text(
                    text = category,
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
                )
            }
        }
    }
}
```

화면 모습 (오른쪽은 화면 밖으로 이어져서 손가락으로 밀어 봐요):

```
[전체] [한식] [중식] [일식] [양식] [분식] [카…
```

- 세로 목록은 `verticalArrangement`, 가로 목록은 `horizontalArrangement`예요.
- 화면에 `LazyColumn`과 `LazyRow`를 함께 놓아도 돼요. 스크롤 **방향이 다르니까** 겹치지 않아요.
- import: `androidx.compose.foundation.lazy.LazyRow`

## 실행해 보면

`setContent`에 `ContactList()`를 넣고 실행하면 이렇게 나와요.

```
┌──────────────────────────┐
│ 김민수                   │  ← 굵게
│ 010-1111-2222            │  ← 회색
└──────────────────────────┘
┌──────────────────────────┐
│ 이영희                   │
│ 010-3333-4444            │
└──────────────────────────┘
┌──────────────────────────┐
│ 박철수                   │
│ 010-5555-6666            │
└──────────────────────────┘
```

- 연락처 하나하나가 `ContactItem` 하나예요. **한 줄짜리 Composable을 반복**해서 목록을 만든 거예요.
- `ContactList()` 대신 `FruitList()`, `ShoppingList()`로 바꿔서도 실행해 보세요.
  `FruitList`는 위아래로 **스크롤**해 보고, `ShoppingList`는 추가·삭제를 눌러 보면서 목록이 바로 바뀌는지 확인해요.

## 꼭 기억할 것

1. 긴 목록은 `LazyColumn { items(리스트) { 항목 -> ... } }`
2. 한 줄을 그리는 Composable을 따로 만들어서 재사용해요.
3. 추가·삭제되는 목록은 `remember { mutableStateListOf(...) }`
4. 아무거나 누를 수 있게: `Modifier.clickable { }`
5. 번호가 필요하면 `itemsIndexed(리스트) { index, 항목 -> }` (index는 0부터)
6. 빈 목록이면 `if (리스트.isEmpty())`로 안내 문구를 보여 줘요.
7. 목록 바깥 여백은 `contentPadding`, 항목 사이 간격은 `spacedBy`, 가로 목록은 `LazyRow`

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `items`에 빨간 줄 | `Alt + Enter` → `androidx.compose.foundation.lazy.items` import |
| `mutableListOf`로 만들고 `add` | 화면이 안 바뀌어요. → `mutableStateListOf` |
| `LazyColumn` 안에 `for` 사용 | `LazyColumn` 안에서는 `items`, `item`을 써요. |
| `verticalScroll`이 있는 `Column` 안에 `LazyColumn` | 같은 방향 스크롤이 겹쳐서 **앱이 꺼져요.** (40장) `LazyColumn` 하나만 쓰세요. |
| `itemsIndexed(list) { item -> }` | `itemsIndexed`는 `index, item` 두 개를 받아요. 순서도 index가 먼저예요. |
| `mutableStateListOf()` (빈 리스트, 자료형 없음) | 무엇을 담을지 몰라서 에러가 나요. → `mutableStateListOf<String>()` |
| `LazyRow`에 `verticalArrangement` | 가로 목록은 `horizontalArrangement`로 간격을 줘요. |

## 연습 문제 정답

### 연습 1. 1부터 100까지 목록

```kotlin
@Composable
fun NumberList() {
    LazyColumn {
        items((1..100).toList()) { number ->
            Text(
                text = "${number}번째 줄",
                modifier = Modifier.padding(12.dp),
                color = if (number % 2 == 0) Color.Blue else Color.Black
            )
        }
    }
}
```

### 연습 2. 영화 목록

```kotlin
data class Movie(val title: String, val year: Int, val rating: Double)

@Composable
fun MovieItem(movie: Movie) {
    Card(modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Column {
                Text(movie.title, fontWeight = FontWeight.Bold)
                Text("${movie.year}년", color = Color.Gray)
            }
            Text("★ ${movie.rating}")
        }
    }
}

@Composable
fun MovieList() {
    val movies = listOf(
        Movie("인사이드 아웃", 2015, 8.1),
        Movie("겨울왕국", 2013, 7.4),
        Movie("토이 스토리", 1995, 8.3)
    )
    LazyColumn {
        item {
            Text("영화 목록", fontSize = 24.sp, modifier = Modifier.padding(16.dp))
        }
        items(movies.sortedByDescending { it.rating }) { movie ->
            MovieItem(movie)
        }
    }
}
```

27장의 `sortedByDescending`으로 평점 높은 순으로 정렬했어요.

### 연습 3. 고른 항목 보여 주기

```kotlin
@Composable
fun MenuPicker() {
    val menus = listOf("김밥", "라면", "떡볶이", "순대", "튀김")
    var selected by remember { mutableStateOf("") }

    Column {
        Text(
            text = if (selected.isEmpty()) "메뉴를 골라 주세요" else "선택: $selected",
            fontSize = 22.sp,
            modifier = Modifier.padding(16.dp)
        )
        LazyColumn {
            items(menus) { menu ->
                Text(
                    text = menu,
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { selected = menu }
                        .background(if (menu == selected) Color(0xFFE3F2FD) else Color.Transparent)
                        .padding(16.dp)
                )
            }
        }
    }
}
```

### 연습 4. (도전) 개수가 있는 장바구니

```kotlin
data class CartItem(val name: String, val count: Int)

@Composable
fun Cart() {
    val cart = remember { mutableStateListOf(CartItem("사과", 1), CartItem("우유", 2)) }

    LazyColumn(modifier = Modifier.padding(16.dp)) {
        item {
            Text("총 ${cart.sumOf { it.count }}개", fontSize = 22.sp)
        }
        items(cart.indices.toList()) { index ->
            val item = cart[index]
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("${item.name} × ${item.count}")
                Button(onClick = { cart[index] = item.copy(count = item.count + 1) }) {
                    Text("+1")
                }
            }
        }
    }
}
```

해석 포인트:
- `data class`는 값을 직접 바꾸지 않고, **`copy`로 새 객체를 만들어 바꿔 끼워요.** (29장)
- `cart[index] = ...` 처럼 자리를 바꾸면 `mutableStateListOf`가 알아채고 화면을 다시 그려요.

### 연습 5. 번호와 줄무늬가 있는 할 일 목록

```kotlin
@Composable
fun NumberedTodos() {
    val todos = listOf("코틀린 41장 읽기", "따라 쓰기", "연습 문제 풀기", "커밋하기", "산책하기")

    LazyColumn {
        itemsIndexed(todos) { index, todo ->
            Text(
                text = "${index + 1}. $todo",
                fontSize = 18.sp,
                modifier = Modifier
                    .fillMaxWidth()
                    .background(if (index % 2 == 0) Color(0xFFF5F5F5) else Color.White)
                    .padding(16.dp)
            )
        }
    }
}
```

짝수 번째(`index`가 0, 2, 4)는 연한 회색 배경이라 줄이 잘 구분돼요.

### 연습 6. 빈 목록 안내가 있는 즐겨찾기

```kotlin
@Composable
fun Favorites() {
    val favorites = remember { mutableStateListOf<String>() }
    val candidates = listOf("서울", "부산", "제주")

    Column(modifier = Modifier.padding(16.dp)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            for (city in candidates) {
                Button(onClick = { favorites.add(city) }, enabled = city !in favorites) {
                    Text(city)
                }
            }
        }
        TextButton(onClick = { favorites.clear() }) {
            Text("모두 지우기")
        }
        if (favorites.isEmpty()) {
            Text("즐겨찾기한 도시가 없어요.", color = Color.Gray)
        } else {
            LazyColumn(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                items(favorites) { city ->
                    Card(modifier = Modifier.fillMaxWidth()) {
                        Text(text = "★ $city", modifier = Modifier.padding(16.dp))
                    }
                }
            }
        }
    }
}
```

- 이미 담은 도시는 `enabled = city !in favorites`로 버튼을 막아서 두 번 담기지 않아요.
- 버튼 3개는 목록이 아니라 개수가 정해진 것이라 `for`로 그려도 괜찮아요. (`LazyColumn` **안**에서만 `items`를 써요)

### 연습 7. (도전) 고를 수 있는 날짜 줄

```kotlin
@Composable
fun DayPicker() {
    val days = (1..14).map { "12월 ${it}일" }
    var selectedDay by remember { mutableStateOf(days[0]) }

    Column {
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            items(days) { day ->
                Text(
                    text = day,
                    color = if (day == selectedDay) Color.White else Color.Black,
                    modifier = Modifier
                        .clickable { selectedDay = day }
                        .background(if (day == selectedDay) Color(0xFF6200EE) else Color(0xFFEEEEEE))
                        .padding(horizontal = 12.dp, vertical = 8.dp)
                )
            }
        }
        Text(text = "선택한 날: $selectedDay", fontSize = 20.sp, modifier = Modifier.padding(16.dp))
    }
}
```

`(1..14).map { "12월 ${it}일" }`로 날짜 글자 14개를 만들었어요. (27장 `map`) 누른 날짜만 보라색 배경에 흰 글씨가 돼요.
