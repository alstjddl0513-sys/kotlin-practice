# Chapter 44. 최종 프로젝트 — 할 일 앱 만들기 📝

## 이번 장에서 배울 것

지금까지 배운 것을 **모두 합쳐서** 진짜 쓸 수 있는 할 일(To-Do) 앱을 만들어요.

| 쓰는 기술 | 배운 장 |
| --- | --- |
| `data class`, `copy` | 29장 |
| `ViewModel`, `private set` | 43장 |
| `mutableStateListOf` | 41장 |
| `OutlinedTextField` | 40장 |
| `LazyColumn` | 41장 |
| `Row`, `Column`, `Modifier.weight` | 38장 |
| `count`, `filter` 같은 컬렉션 함수 | 27장 |
| 확장 함수 (더 다듬기에서 사용) | 33장 |
| `supportingText`, `isError` (더 다듬기에서 사용) | 40장 |

## 0. 준비

43장에서 추가한 `lifecycle-viewmodel-compose` 라이브러리를 그대로 써요. 아직 안 했다면 43장 0번을 먼저 따라 하세요.

## 1. 완성된 앱의 모습

```
┌──────────────────────────────┐
│ 할 일 목록                    │
│ ┌──────────────────┐ ┌────┐  │
│ │ 할 일을 입력하세요 │ │추가│  │
│ └──────────────────┘ └────┘  │
│ 완료 1 / 전체 3               │
│ ☑ ~~우유 사기~~         삭제  │
│ ☐ 코틀린 44장 공부       삭제  │
│ ☐ 운동하기              삭제  │
└──────────────────────────────┘
```

- 글을 쓰고 **추가**를 누르면 목록에 생겨요.
- 체크박스를 누르면 **완료** 표시(가운데 줄)가 생겨요.
- **삭제**를 누르면 사라져요.

## 2. 데이터 모양: `data class Todo`

```kotlin
data class Todo(
    val id: Int,
    val title: String,
    val done: Boolean = false
)
```

| 속성 | 뜻 |
| --- | --- |
| `id` | 할 일마다 다른 **번호표**. 같은 제목의 할 일이 두 개여도 구분할 수 있어요. |
| `title` | 할 일 내용 |
| `done` | 끝냈는지. 기본값은 `false`(18장 기본값) |

모두 `val`이에요. 바꿀 땐 `copy`로 **새 객체**를 만들어 바꿔 끼워요. 이렇게 해야 Compose가 "바뀌었다!"를 확실히 알아채요.

## 3. 두뇌: `TodoViewModel` ⭐

```kotlin
class TodoViewModel : ViewModel() {
    val todos = mutableStateListOf<Todo>()
    private var nextId = 1

    fun add(title: String) {
        if (title.isBlank()) return
        todos.add(Todo(id = nextId, title = title.trim()))
        nextId++
    }

    fun toggle(todo: Todo) {
        val index = todos.indexOf(todo)
        if (index != -1) {
            todos[index] = todo.copy(done = !todo.done)
        }
    }

    fun delete(todo: Todo) {
        todos.remove(todo)
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `val todos = mutableStateListOf<Todo>()` | 할 일 목록. 추가·삭제·교체하면 화면이 저절로 바뀌어요. |
| `private var nextId = 1` | 다음에 줄 번호표. 바깥에선 볼 필요가 없어서 `private`이에요. |
| `if (title.isBlank()) return` | 빈칸이나 띄어쓰기만 있으면 **아무것도 안 하고** 끝내요. |
| `title.trim()` | 앞뒤 띄어쓰기를 지워요. (`"  공부 "` → `"공부"`) |
| `todos.indexOf(todo)` | 그 할 일이 **몇 번째**에 있는지 찾아요. 없으면 `-1`이에요. |
| `todo.copy(done = !todo.done)` | `done`만 반대로 바꾼 **새 Todo**를 만들어요. |
| `todos[index] = ...` | 그 자리를 새 Todo로 **바꿔 끼워요.** |

> 💡 43장 6번처럼 `_todos`(안에서만)와 `todos: List<Todo>`(읽기만)로 나누면 더 안전해요. 여기서는 코드를 짧게 하려고 `todos`를 바로 열어 뒀어요.

## 4. 한 줄 그리기: `TodoItem`

```kotlin
@Composable
fun TodoItem(todo: Todo, onToggle: () -> Unit, onDelete: () -> Unit) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Checkbox(checked = todo.done, onCheckedChange = { onToggle() })
        Text(
            text = todo.title,
            modifier = Modifier.weight(1f),
            fontSize = 18.sp,
            color = if (todo.done) Color.Gray else Color.Black,
            textDecoration = if (todo.done) TextDecoration.LineThrough else TextDecoration.None
        )
        TextButton(onClick = onDelete) {
            Text("삭제")
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `Checkbox(checked = ..., onCheckedChange = { ... })` | 체크박스예요. `checked`로 체크 여부를 보여 주고, 누르면 `onCheckedChange`가 불려요. (`TextField`의 `value`/`onValueChange`와 같은 방식!) |
| `Modifier.weight(1f)` | 제목이 남는 공간을 다 차지해서, 삭제 버튼은 **오른쪽 끝**으로 밀려나요. |
| `TextDecoration.LineThrough` | 글자 가운데에 **줄을 그어요.** 완료 표시예요. |

`TodoItem`은 ViewModel을 몰라요. "눌렸어요"만 함수(`onToggle`, `onDelete`)로 알려 줘요. (42장과 같은 방식)

## 5. 전체 화면: `TodoScreen`

```kotlin
@Composable
fun TodoScreen(viewModel: TodoViewModel = viewModel()) {
    var input by remember { mutableStateOf("") }
    val doneCount = viewModel.todos.count { it.done }

    Column(modifier = Modifier.padding(16.dp)) {
        Text("할 일 목록", fontSize = 28.sp, fontWeight = FontWeight.Bold)

        Row(verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = input,
                onValueChange = { input = it },
                label = { Text("할 일을 입력하세요") },
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            Spacer(modifier = Modifier.width(8.dp))
            Button(
                onClick = {
                    viewModel.add(input)
                    input = ""
                },
                enabled = input.isNotBlank()
            ) {
                Text("추가")
            }
        }

        Text(
            text = "완료 $doneCount / 전체 ${viewModel.todos.size}",
            color = Color.Gray,
            modifier = Modifier.padding(vertical = 8.dp)
        )

        if (viewModel.todos.isEmpty()) {
            Text("할 일이 없어요. 하나 추가해 보세요!", color = Color.Gray)
        }

        LazyColumn {
            items(viewModel.todos, key = { it.id }) { todo ->
                TodoItem(
                    todo = todo,
                    onToggle = { viewModel.toggle(todo) },
                    onDelete = { viewModel.delete(todo) }
                )
            }
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `var input by remember { ... }` | 입력 칸 글자는 이 화면 안에서만 쓰니 `remember`로 충분해요. |
| `viewModel.todos.count { it.done }` | 완료된 할 일 개수 (27장 `count`) |
| `items(viewModel.todos, key = { it.id })` | `key`로 각 줄에 **번호표**를 붙여요. 중간 항목을 지워도 Compose가 어느 줄인지 헷갈리지 않아요. |

## 6. 데이터가 흐르는 길

```
[사용자가 체크박스 누름]
      ↓  onToggle()
[TodoScreen] → viewModel.toggle(todo)
      ↓
[TodoViewModel] todos[index] = todo.copy(done = true)
      ↓  (상태가 바뀜)
[Compose가 화면을 다시 그림] → 체크 표시 + 가운데 줄
```

**이벤트는 위로(화면 → ViewModel), 데이터는 아래로(ViewModel → 화면)** 흘러요.
요즘 안드로이드 앱에서 많이 쓰는 모양이에요. 이 흐름을 이해했다면 큰 고비를 넘긴 거예요! 🎉

## 7. 더 다듬기 1: 키보드의 완료 버튼으로 추가하기

지금은 글을 쓴 뒤 손을 뻗어 **추가** 버튼을 눌러야 해요. 키보드 오른쪽 아래 버튼을 **완료(✓)**로 바꾸고, 그걸 누르면 바로 추가되게 해 볼게요.

```kotlin
OutlinedTextField(
    value = input,
    onValueChange = { input = it },
    singleLine = true,
    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
    keyboardActions = KeyboardActions(onDone = { submit() })
)
```

| 조각 | 뜻 |
| --- | --- |
| `KeyboardOptions(imeAction = ImeAction.Done)` | 키보드의 Enter 자리 버튼을 **완료** 버튼으로 바꿔요. (40장에서는 `keyboardType`으로 숫자 키보드를 골랐죠) |
| `KeyboardActions(onDone = { ... })` | 그 완료 버튼을 눌렀을 때 할 일이에요. |

import: `androidx.compose.foundation.text.KeyboardActions`, `androidx.compose.ui.text.input.ImeAction`

> `submit()`은 **추가** 버튼을 누를 때와 같은 일을 하는 람다예요. 바로 아래 8번에서 만들어요.

## 8. 더 다듬기 2: 같은 할 일은 두 번 넣지 않기

"우유 사기"를 실수로 두 번 넣지 않게 막아 볼게요. `TodoViewModel`을 고치지 않고 **확장 함수**(33장)로 기능을 붙일 수 있어요.

```kotlin
fun TodoViewModel.addIfNew(title: String): Boolean {
    val trimmed = title.trim()
    if (todos.any { it.title == trimmed }) {
        return false
    }
    add(trimmed)
    return true
}
```

- `todos.any { 조건 }` → 하나라도 조건에 맞으면 `true`예요. (27장)
- 이미 있으면 `false`, 새로 넣었으면 `true`를 돌려줘서 **결과를 화면에 알려 줘요.**
- 확장 함수 안에서는 `todos`, `add()`처럼 `TodoViewModel`의 **바깥에 열린 것**만 쓸 수 있어요. `private var nextId`는 못 써요.

이제 입력 칸을 따로 떼어 내서, 위의 두 가지를 모두 담아요.

```kotlin
@Composable
fun TodoInput(onAdd: (String) -> Boolean) {
    var input by remember { mutableStateOf("") }
    var error by remember { mutableStateOf("") }

    val submit = {
        if (input.isNotBlank()) {
            if (onAdd(input)) {
                input = ""
                error = ""
            } else {
                error = "이미 있는 할 일이에요"
            }
        }
    }

    Row(verticalAlignment = Alignment.CenterVertically) {
        OutlinedTextField(
            value = input,
            onValueChange = {
                input = it
                error = ""
            },
            label = { Text("할 일을 입력하세요") },
            singleLine = true,
            isError = error.isNotEmpty(),
            supportingText = { if (error.isNotEmpty()) Text(error) },
            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
            keyboardActions = KeyboardActions(onDone = { submit() }),
            modifier = Modifier.weight(1f)
        )
        Spacer(modifier = Modifier.width(8.dp))
        Button(onClick = submit, enabled = input.isNotBlank()) {
            Text("추가")
        }
    }
}
```

### 해석

- `onAdd: (String) -> Boolean` → 글자를 받아서 "넣었는지"를 돌려주는 함수를 받아요. `TodoInput`은 ViewModel을 몰라요. (39장 상태 끌어올리기)
- `val submit = { ... }` → 람다(26장)를 변수에 담아서, 완료 버튼과 추가 버튼이 **같은 동작**을 쓰게 했어요.
- `Button(onClick = submit)` → 담아 둔 람다를 그대로 넘겨요. 괄호를 붙이지 않아요.
- 넣지 못했으면 입력 칸을 비우지 않고 빨간 안내만 보여 줘요. 다시 타자를 치면 안내가 사라져요.

## 9. 더 다듬기 3: 진행 중인 할 일을 먼저 보여 주기

할 일이 많아지면 끝낸 것과 남은 것이 섞여서 보기 불편해요. **보여 줄 때만** 정렬해요.

```kotlin
@Composable
fun SortedTodoScreen(viewModel: TodoViewModel = viewModel()) {
    val sorted = viewModel.todos.sortedBy { it.done }

    Column(modifier = Modifier.padding(16.dp)) {
        Text("할 일 목록 (진행 중 먼저)", fontSize = 24.sp, fontWeight = FontWeight.Bold)
        TodoInput(onAdd = { viewModel.addIfNew(it) })
        LazyColumn {
            items(sorted, key = { it.id }) { todo ->
                TodoItem(
                    todo = todo,
                    onToggle = { viewModel.toggle(todo) },
                    onDelete = { viewModel.delete(todo) }
                )
            }
        }
    }
}
```

- `sortedBy { it.done }` → `false`(진행 중)가 `true`(완료)보다 **앞**에 와요. (27장 `sortedBy`)
- `sortedBy`는 원래 리스트를 바꾸지 않고 **정렬된 새 리스트**를 돌려줘요. 그래서 ViewModel의 `todos` 순서는 그대로예요.
- 체크박스를 누르면 그 할 일이 **아래로 내려가요.** `todos`가 바뀌면 화면이 다시 그려지면서 `sorted`도 새로 계산되기 때문이에요.
- `key = { it.id }` 덕분에 순서가 바뀌어도 Compose가 어느 줄이 어느 할 일인지 헷갈리지 않아요.

## 실행해 보면

할 일 세 개를 추가하고, 첫 번째를 체크하고, 세 번째를 삭제해 봤어요.

```
할 일 목록
┌ 할 일을 입력하세요 ──────┐ [추가]
└──────────────────────────┘
완료 1 / 전체 2
☑ ~~우유 사기~~            삭제    ← 체크하면 회색 + 가운데 줄
☐ 코틀린 공부              삭제
```

- **추가**를 누르면 입력 칸이 비워지고 목록 맨 아래에 새 할 일이 생겨요. 입력 칸이 비어 있으면 [추가] 버튼은 회색으로 꺼져 있어요.
- 체크박스를 누를 때마다 "완료 1 / 전체 2"의 숫자가 바로 바뀌어요.
- 화면을 **가로로 돌려도** 할 일 목록이 그대로 남아 있어요. 목록이 `TodoViewModel`에 있기 때문이에요. (43장)
- 앱을 **완전히 껐다 켜면** 목록이 사라져요. 폰에 저장하는 방법(Room)은 이 장 맨 끝의 "다음에 공부하면 좋은 것"을 보세요.

## 꼭 기억할 것

1. 데이터는 `data class`, 바꿀 땐 `copy`로 새로 만들어 바꿔 끼워요.
2. 목록과 규칙은 `ViewModel`에, 그리는 건 Composable에.
3. 한 줄짜리 Composable(`TodoItem`)은 함수(`onToggle`, `onDelete`)로 이벤트를 알려요.
4. `LazyColumn`의 `items`에는 `key = { it.id }`를 붙여 주세요.
5. 키보드 완료 버튼: `keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done)` + `keyboardActions = KeyboardActions(onDone = { })`
6. 클래스를 고치지 않고 기능을 붙일 땐 확장 함수 `fun TodoViewModel.이름() { }`
7. 정렬은 보여 줄 때만: `todos.sortedBy { it.done }` (원래 리스트는 그대로)

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `todo.done = true` | `val`이라 안 돼요. `todos[index] = todo.copy(done = true)` |
| `Todo`의 `done`을 `var`로 바꾸고 직접 수정 | 리스트는 그대로라서 화면이 **안 바뀔 수 있어요.** `copy`로 바꿔 끼우세요. |
| 체크박스를 눌러도 체크가 안 됨 | `onCheckedChange`에서 ViewModel 함수를 부르는지 확인하세요. |
| 삭제 버튼이 제목 바로 옆에 붙음 | 제목 `Text`에 `Modifier.weight(1f)`를 주세요. |
| `TextDecoration` 빨간 줄 | `Alt + Enter` → `androidx.compose.ui.text.style.TextDecoration` |
| `imeAction`만 바꾸고 완료를 눌러도 추가가 안 됨 | 눌렀을 때 할 일은 `keyboardActions = KeyboardActions(onDone = { ... })`에 따로 적어야 해요. |
| 확장 함수에서 `nextId` 사용 | `private`이라 클래스 밖(확장 함수)에서는 못 써요. 열려 있는 `add()`를 부르세요. |
| `todos.sortBy { it.done }`로 정렬 | `sortBy`는 **원래 리스트를 바꿔요.** 보여 주기만 할 땐 새 리스트를 주는 `sortedBy`를 쓰세요. |
| `Button(onClick = submit())` | 괄호를 붙이면 그리는 순간 실행돼요. → `onClick = submit` |

## 연습 문제 정답

### 연습 1. 남은 할 일 안내 문구

```kotlin
@Composable
fun TodoSummary(todos: List<Todo>) {
    val remaining = todos.count { !it.done }
    val message = when {
        todos.isEmpty() -> "할 일을 추가해 보세요."
        remaining == 0 -> "모두 끝냈어요! 대단해요!"
        else -> "남은 할 일 ${remaining}개"
    }
    Text(message, fontSize = 18.sp, color = if (remaining == 0 && todos.isNotEmpty()) Color.Blue else Color.Black)
}
```

`TodoScreen` 안에서 `TodoSummary(viewModel.todos)`로 불러요.

### 연습 2. 완료 항목 한꺼번에 지우기

`TodoViewModel` 안에 함수를 하나 추가해요. (아래는 추가한 뒤의 전체 모습이에요)

```kotlin
class TodoViewModel : ViewModel() {
    val todos = mutableStateListOf<Todo>()
    private var nextId = 1

    fun add(title: String) {
        if (title.isBlank()) return
        todos.add(Todo(id = nextId, title = title.trim()))
        nextId++
    }

    fun toggle(todo: Todo) {
        val index = todos.indexOf(todo)
        if (index != -1) {
            todos[index] = todo.copy(done = !todo.done)
        }
    }

    fun delete(todo: Todo) {
        todos.remove(todo)
    }

    fun clearDone() {
        todos.removeAll { it.done }
    }
}
```

화면에는 버튼을 추가해요.

```kotlin
@Composable
fun ClearDoneButton(viewModel: TodoViewModel) {
    OutlinedButton(
        onClick = { viewModel.clearDone() },
        enabled = viewModel.todos.any { it.done }
    ) {
        Text("완료 항목 지우기")
    }
}
```

- `removeAll { it.done }` → 조건에 맞는 항목을 **모두** 지워요.
- `any { it.done }` → 하나라도 완료된 게 있으면 `true`. 지울 게 없으면 버튼을 꺼 둬요.

### 연습 3. 전체 / 진행 중 / 완료 필터

```kotlin
enum class TodoFilter(val label: String) {
    ALL("전체"), ACTIVE("진행 중"), DONE("완료")
}

@Composable
fun FilteredTodoList(viewModel: TodoViewModel = viewModel()) {
    var filter by remember { mutableStateOf(TodoFilter.ALL) }
    val shown = when (filter) {
        TodoFilter.ALL -> viewModel.todos
        TodoFilter.ACTIVE -> viewModel.todos.filter { !it.done }
        TodoFilter.DONE -> viewModel.todos.filter { it.done }
    }

    Column(modifier = Modifier.padding(16.dp)) {
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            TodoFilter.entries.forEach { f ->
                if (f == filter) {
                    Button(onClick = { filter = f }) { Text(f.label) }
                } else {
                    OutlinedButton(onClick = { filter = f }) { Text(f.label) }
                }
            }
        }
        LazyColumn {
            items(shown, key = { it.id }) { todo ->
                TodoItem(
                    todo = todo,
                    onToggle = { viewModel.toggle(todo) },
                    onDelete = { viewModel.delete(todo) }
                )
            }
        }
    }
}
```

- `enum class`(32장)로 필터 세 가지를 정했어요. `TodoFilter.entries`는 모든 값을 리스트로 줘요.
- 고른 필터는 꽉 찬 `Button`, 나머지는 테두리만 있는 `OutlinedButton`으로 보여 줘요.
- 원래 목록(`viewModel.todos`)은 그대로 두고, **보여 줄 목록**(`shown`)만 `filter`로 걸러요.

### 연습 4. (도전) 진행률 막대

```kotlin
@Composable
fun TodoProgress(todos: List<Todo>) {
    val total = todos.size
    val done = todos.count { it.done }
    val ratio = if (total == 0) 0f else done.toFloat() / total

    Column(modifier = Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
        Text("진행률 ${(ratio * 100).toInt()}%  ($done / $total)")
        LinearProgressIndicator(
            progress = { ratio },
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

- `done.toFloat() / total` → 정수끼리 나누면 소수점이 버려져서(05장) `0`이 돼요. 그래서 `Float`로 바꿔서 나눴어요.
- `if (total == 0) 0f` → 0으로 나누지 않게 막았어요.
- `LinearProgressIndicator(progress = { 0.6f })` → 막대가 60% 채워져요.

### 연습 5. 모두 완료하기

```kotlin
fun TodoViewModel.completeAll() {
    for (i in todos.indices) {
        todos[i] = todos[i].copy(done = true)
    }
}
```

`TodoScreen`의 "완료 1 / 전체 3" 글자 아래에 버튼을 하나 붙여요.

```kotlin
OutlinedButton(
    onClick = { viewModel.completeAll() },
    enabled = viewModel.todos.any { !it.done }
) {
    Text("모두 완료")
}
```

- 자리마다 `copy(done = true)`로 **바꿔 끼워요.** (본문 3번 `toggle`과 같은 방식)
- 남은 할 일이 하나도 없으면 버튼을 막았어요. (`any { !it.done }` → 안 끝난 게 하나라도 있나?)

### 연습 6. 정렬 방식 고르기

```kotlin
@Composable
fun SortableTodoList(viewModel: TodoViewModel = viewModel()) {
    var newestFirst by remember { mutableStateOf(false) }
    val shown = if (newestFirst) {
        viewModel.todos.sortedByDescending { it.id }
    } else {
        viewModel.todos.sortedBy { it.done }
    }

    Column(modifier = Modifier.padding(16.dp)) {
        TodoInput(onAdd = { viewModel.addIfNew(it) })
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { newestFirst = false }, enabled = newestFirst) {
                Text("진행 중 먼저")
            }
            Button(onClick = { newestFirst = true }, enabled = !newestFirst) {
                Text("최근 추가 순")
            }
        }
        LazyColumn {
            items(shown, key = { it.id }) { todo ->
                TodoItem(
                    todo = todo,
                    onToggle = { viewModel.toggle(todo) },
                    onDelete = { viewModel.delete(todo) }
                )
            }
        }
    }
}
```

- `id`는 추가할 때마다 1씩 커지니까, `sortedByDescending { it.id }`면 **최근에 넣은 것**이 맨 위예요.
- 지금 고른 방식의 버튼은 `enabled = false`로 흐릿하게 해서 무엇을 골랐는지 보여 줘요.

### 연습 7. (도전) 삭제 취소하기

`TodoViewModel` 안에 아래 내용을 추가하고, 원래 있던 `delete`를 이것으로 바꿔요.

```kotlin
    private var lastDeleted: Todo? = null
    private var lastDeletedIndex = -1
    var canUndo by mutableStateOf(false)
        private set

    fun delete(todo: Todo) {
        val index = todos.indexOf(todo)
        if (index == -1) return
        todos.removeAt(index)
        lastDeleted = todo
        lastDeletedIndex = index
        canUndo = true
    }

    fun undo() {
        val todo = lastDeleted ?: return
        todos.add(minOf(lastDeletedIndex, todos.size), todo)
        lastDeleted = null
        canUndo = false
    }
```

화면(`TodoScreen`)에는 버튼을 하나 붙여요.

```kotlin
if (viewModel.canUndo) {
    TextButton(onClick = { viewModel.undo() }) {
        Text("방금 지운 할 일 되돌리기")
    }
}
```

- 지울 때 **무엇을**(`lastDeleted`), **어디서**(`lastDeletedIndex`) 지웠는지 기억해 둬요.
- `val todo = lastDeleted ?: return` → 기억한 게 없으면 아무것도 안 해요. (25장 `?: return`)
- `todos.add(위치, 항목)` → 원래 있던 **자리에** 다시 끼워 넣어요. 그사이 다른 걸 더 지워서 리스트가 짧아졌을 수도 있으니, `minOf`로 위치와 리스트 크기 중 **작은 값**을 골라 범위를 벗어나지 않게 했어요.
- `canUndo`는 화면이 보고 버튼을 보여 줄지 정하니까 **상태**(`mutableStateOf`)예요.

---

## 🎓 수료를 축하해요!

여기까지 왔다면 여러분은

- 코틀린 문법 (변수, 조건문, 반복문, 함수, 클래스, 컬렉션, 널 안전, 람다, 코루틴)
- 안드로이드 Compose 화면 (레이아웃, 상태, 입력, 목록, 화면 이동, ViewModel)

을 모두 한 번씩 써 본 거예요.

### 다음에 공부하면 좋은 것

| 주제 | 무엇을 할 수 있나요 |
| --- | --- |
| **Room** | 앱을 꺼도 할 일이 **사라지지 않게** 폰에 저장해요. |
| **Retrofit** | 인터넷에서 **진짜 데이터**(날씨, 뉴스)를 받아와요. |
| **Hilt** | 큰 앱에서 객체를 깔끔하게 연결해요. |
| **Flow** | 계속 바뀌는 데이터를 코루틴으로 다뤄요. |

가장 좋은 공부는 **내가 쓰고 싶은 앱을 직접 만들어 보는 것**이에요. 이 할 일 앱에 기능을 하나씩 붙여 보는 것부터 시작해 보세요!
