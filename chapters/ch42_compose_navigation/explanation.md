# Chapter 42. 화면 이동 (Navigation)

## 이번 장에서 배울 것

- 여러 화면을 오가는 **Navigation Compose**
- 화면에 이름(**route**)을 붙이고 이동하기 (`navigate`)
- 뒤로 가기 (`popBackStack`)
- 다음 화면에 **값 넘겨주기** (`"detail/{name}"`)
- **숫자** 값 넘기기 (`NavType.IntType`)
- 같은 화면이 겹쳐 쌓이지 않게 하기, 여러 화면을 한 번에 돌아가기
- 뒤로 가기를 가로채는 `BackHandler`

## 0. 준비: 라이브러리 추가하기 ⚠️

화면 이동 기능은 기본 프로젝트에 들어 있지 않아서 **직접 추가**해야 해요. 한 번만 하면 돼요.

1. 왼쪽 프로젝트 창에서 **Gradle Scripts** → **`build.gradle.kts (Module :app)`** 을 열어요.
   (`(Project: ...)`가 아니라 **`(Module :app)`** 이에요!)
2. 아래쪽 `dependencies { ... }` 안, 맨 아래 줄에 다음 한 줄을 추가해요.

```kotlin
dependencies {
    // ... 원래 있던 줄들은 그대로 두고 ...
    implementation("androidx.navigation:navigation-compose:2.9.0")
}
```

3. 위쪽에 나타나는 노란 띠의 **Sync Now** 를 눌러요. (아래 진행 막대가 끝날 때까지 기다려요)

> 💡 Android Studio가 "버전 카탈로그(libs.versions.toml)를 쓰세요"라는 노란 경고를 보여 줄 수 있어요. 무시해도 잘 동작해요.

## 1. 화면 이동의 3가지 재료

| 재료 | 역할 | 비유 |
| --- | --- | --- |
| `NavController` | 화면을 **이동시키는** 리모컨 | 엘리베이터 버튼 |
| `NavHost` | 화면들을 **담아 두고** 지금 화면을 보여 주는 곳 | 건물 |
| route (문자열) | 각 화면의 **이름(주소)** | 층 번호 |

## 2. 화면 두 개 만들기

먼저 화면을 평범한 Composable로 만들어요. 화면은 **"어디로 갈지" 모르게** 만들고, 버튼을 누르면 할 일을 **함수로 받아요.**

```kotlin
@Composable
fun HomeScreen(onGoToAbout: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("홈 화면", fontSize = 28.sp)
        Button(onClick = onGoToAbout) {
            Text("소개 화면으로")
        }
    }
}

@Composable
fun AboutScreen(onBack: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("소개 화면", fontSize = 28.sp)
        Text("코틀린으로 만든 앱이에요.")
        Button(onClick = onBack) {
            Text("뒤로 가기")
        }
    }
}
```

- `onGoToAbout: () -> Unit` → 26장의 **함수 타입** 매개변수예요. "버튼 눌리면 이걸 실행해 줘"라는 뜻이에요.
- 화면이 `NavController`를 직접 몰라도 되니, 미리보기도 쉽고 재사용하기도 좋아요.

## 3. `NavHost`로 연결하기 ⭐

```kotlin
@Composable
fun SimpleNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "home") {
        composable("home") {
            HomeScreen(onGoToAbout = { navController.navigate("about") })
        }
        composable("about") {
            AboutScreen(onBack = { navController.popBackStack() })
        }
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `val navController = rememberNavController()` | 화면 이동 리모컨을 만들어 기억해요. |
| `NavHost(navController = ..., startDestination = "home")` | 화면들을 담는 곳. **처음엔 `"home"` 화면**을 보여 줘요. |
| `composable("home") { ... }` | `"home"`이라는 이름의 화면이 무엇인지 등록해요. |
| `navController.navigate("about")` | `"about"` 화면으로 **이동**해요. |
| `navController.popBackStack()` | **이전 화면으로 돌아가요.** |

### 화면이 쌓이는 모양 (백 스택)

화면은 **접시 쌓기**처럼 쌓여요.

```
처음:            [home]
navigate("about"): [home, about]   ← 맨 위(about)가 보여요
popBackStack():  [home]            ← 맨 위를 치우면 home이 보여요
```

폰의 **뒤로 가기 버튼(제스처)** 도 자동으로 `popBackStack()`처럼 동작해요.

## 4. 다음 화면에 값 넘기기 ⭐

과일 목록에서 하나를 누르면, 상세 화면에 **어떤 과일인지** 알려 줘야 해요.
route에 `{이름}` 모양의 **빈칸**을 만들어요.

```kotlin
@Composable
fun FruitNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "list") {
        composable("list") {
            FruitListScreen(onFruitClick = { fruit ->
                navController.navigate("detail/$fruit")
            })
        }
        composable("detail/{fruit}") { backStackEntry ->
            val fruit = backStackEntry.arguments?.getString("fruit") ?: ""
            FruitDetailScreen(fruit = fruit, onBack = { navController.popBackStack() })
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `composable("detail/{fruit}")` | `detail/` 뒤에 오는 글자를 `fruit`라는 이름으로 받겠다는 뜻이에요. |
| `navigate("detail/$fruit")` | 예: `"detail/사과"`로 이동 → `fruit` 칸에 `"사과"`가 들어가요. |
| `backStackEntry.arguments?.getString("fruit")` | 빈칸에 들어온 값을 꺼내요. 없을 수도 있어서 `?.`와 `?: ""`(25장)를 써요. |

목록 화면과 상세 화면은 이렇게 생겼어요.

```kotlin
@Composable
fun FruitListScreen(onFruitClick: (String) -> Unit) {
    val fruits = listOf("사과", "바나나", "포도", "딸기")

    LazyColumn {
        items(fruits) { fruit ->
            Text(
                text = fruit,
                fontSize = 24.sp,
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onFruitClick(fruit) }
                    .padding(16.dp)
            )
        }
    }
}

@Composable
fun FruitDetailScreen(fruit: String, onBack: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(fruit, fontSize = 40.sp)
        Text("${fruit}는 맛있는 과일이에요.")
        Button(onClick = onBack) {
            Text("목록으로")
        }
    }
}
```

- `onFruitClick: (String) -> Unit` → **문자열 하나를 받는** 함수예요. 누른 과일 이름을 넘겨줘요.

> ⚠️ 넘기는 값에 `/` 가 들어가면 주소가 헷갈려서 이동이 안 돼요. 이름이나 숫자 같은 간단한 값만 넘기세요.

## 5. 숫자 값 넘기기

route로 넘긴 값은 기본적으로 **문자열**이에요. 숫자로 받고 싶으면 "이 칸은 `Int`예요"라고 알려 줘요.

```kotlin
@Composable
fun ProductNav() {
    val navController = rememberNavController()
    val products = listOf("키보드", "마우스", "모니터")

    NavHost(navController = navController, startDestination = "products") {
        composable("products") {
            Column(modifier = Modifier.padding(16.dp)) {
                for (i in products.indices) {
                    Button(onClick = { navController.navigate("product/$i") }) {
                        Text(products[i])
                    }
                }
            }
        }
        composable(
            route = "product/{index}",
            arguments = listOf(navArgument("index") { type = NavType.IntType })
        ) { backStackEntry ->
            val index = backStackEntry.arguments?.getInt("index") ?: 0
            Column(modifier = Modifier.padding(16.dp)) {
                Text(products[index], fontSize = 32.sp)
                Text("${index + 1}번째 상품이에요.")
                Button(onClick = { navController.popBackStack() }) {
                    Text("목록으로")
                }
            }
        }
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `arguments = listOf(navArgument("index") { ... })` | `{index}` 칸에 대한 설명을 붙여요. |
| `type = NavType.IntType` | 이 칸에 들어오는 값은 `Int`예요. |
| `arguments?.getInt("index")` | 문자열이 아니라 **`Int`로** 꺼내요. 그래서 `products[index]`, `index + 1`을 바로 쓸 수 있어요. |

- 목록의 **위치(번호)**나 상품 번호처럼 숫자로 계산할 값은 `IntType`으로 넘기면 편해요.
- import: `androidx.navigation.NavType`, `androidx.navigation.navArgument`

> ⚠️ `IntType`인데 `navigate("product/abc")`처럼 숫자가 아닌 값을 넘기면 화면을 찾지 못하고 앱이 꺼져요.

## 6. 겹쳐 쌓이지 않게, 한 번에 돌아가기

"다음" 버튼을 아주 빨리 두 번 누르면 같은 화면이 **두 장** 쌓일 수 있어요. 그러면 뒤로 가기를 두 번 눌러야 하죠.
그리고 마지막 화면에서 **처음 화면으로 한 번에** 돌아가고 싶을 때도 있어요.

```kotlin
@Composable
fun StepNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "step1") {
        composable("step1") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("1단계: 메뉴 고르기", fontSize = 24.sp)
                Button(onClick = { navController.navigate("step2") { launchSingleTop = true } }) {
                    Text("다음")
                }
            }
        }
        composable("step2") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("2단계: 주소 입력", fontSize = 24.sp)
                Button(onClick = { navController.navigate("step3") { launchSingleTop = true } }) {
                    Text("주문하기")
                }
            }
        }
        composable("step3") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("3단계: 주문 완료!", fontSize = 24.sp)
                Button(onClick = { navController.popBackStack("step1", inclusive = false) }) {
                    Text("처음으로")
                }
            }
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `navigate("step2") { launchSingleTop = true }` | 맨 위가 이미 `step2`면 **또 쌓지 않아요.** |
| `popBackStack("step1", inclusive = false)` | `step1`이 맨 위에 올 때까지 위의 화면을 **한꺼번에** 치워요. `inclusive = false`라서 `step1`은 남겨요. |

백 스택으로 보면:

```
다음 → 주문하기:        [step1, step2, step3]
처음으로:               [step1]                ← step2, step3을 한 번에 치움
```

연습 문제 4번 힌트에 나오는 `popUpTo("login") { inclusive = true }`는 **이동하면서** 치우는 것, `popBackStack("step1", ...)`은 **돌아가면서** 치우는 거예요.

## 7. `BackHandler`: 뒤로 가기 가로채기

글을 쓰다가 실수로 뒤로 가기를 누르면 내용이 날아가요. `BackHandler`로 **뒤로 가기를 내가 처리**할 수 있어요.

```kotlin
@Composable
fun WriteScreen() {
    var text by remember { mutableStateOf("") }
    var showWarning by remember { mutableStateOf(false) }

    BackHandler(enabled = text.isNotEmpty()) {
        showWarning = true
    }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = text,
            onValueChange = {
                text = it
                showWarning = false
            },
            label = { Text("글쓰기") }
        )
        if (showWarning) {
            Text("작성 중인 글이 있어요! 나가려면 내용을 지워 주세요.", color = Color.Red)
        }
    }
}
```

### 해석

- `BackHandler(enabled = 조건) { 할 일 }` → 조건이 `true`일 때 뒤로 가기를 누르면, 원래 동작 대신 **중괄호 안**을 실행해요.
- 글이 있으면 경고만 보여 주고 화면은 그대로예요. 글을 모두 지우면 `enabled`가 `false`가 돼서 뒤로 가기가 **원래대로** 동작해요.
- import: `androidx.activity.compose.BackHandler`

> ⚠️ 이유 없이 뒤로 가기를 막으면 사용자가 앱에 갇힌 느낌을 받아요. 꼭 필요할 때만, `enabled`로 조건을 걸어서 쓰세요.

## 실행해 보면

```
[목록 화면]            과일을 누르면 →    [상세 화면]
 사과                                     포도         ← 아주 크게
 바나나                                   포도는 맛있는 과일이에요.
 포도   ← 누름                            [목록으로]
 딸기
                       ← 뒤로 가기 / [목록으로]
```

- `"detail/포도"`처럼 **한글 값도 잘 넘어가요.**
- 상세 화면에서 [목록으로] 버튼을 눌러도, 폰의 **뒤로 가기**를 눌러도 목록으로 돌아와요. 둘 다 `popBackStack()`과 같은 일을 해요.
- 목록 화면에서 한 번 더 뒤로 가기를 누르면? 쌓인 화면이 없으니 **앱이 닫혀요.**

## 꼭 기억할 것

1. 먼저 `build.gradle.kts (Module :app)`에 `navigation-compose`를 추가하고 **Sync Now**.
2. `val navController = rememberNavController()`
3. `NavHost(navController, startDestination = "처음화면") { composable("이름") { 화면() } }`
4. 이동: `navController.navigate("이름")`, 뒤로: `navController.popBackStack()`
5. 값 넘기기: `composable("detail/{값이름}")` + `arguments?.getString("값이름")`
6. 숫자로 넘기기: `arguments = listOf(navArgument("값이름") { type = NavType.IntType })` + `getInt`
7. 겹침 방지 `navigate("이름") { launchSingleTop = true }`, 한 번에 돌아가기 `popBackStack("이름", inclusive = false)`
8. 뒤로 가기 가로채기: `BackHandler(enabled = 조건) { }`

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `rememberNavController`, `NavHost`가 빨간 줄 | 라이브러리를 추가하고 **Sync Now**를 눌렀는지 확인하세요. 그다음 `Alt + Enter`로 import. |
| `(Project: ...)` 쪽 `build.gradle.kts`에 추가 | **`(Module :app)`** 파일에 넣어야 해요. |
| 앱이 꺼지며 `Navigation destination ... cannot be found` | `navigate("이름")`의 이름이 `composable("이름")`과 **한 글자라도** 다르면 생겨요. 오타를 확인하세요. |
| 화면 안에서 `navController`를 직접 사용 | 화면에는 `onBack: () -> Unit` 같은 함수만 넘기면 깔끔해요. |
| `getString("name")`인데 route는 `{fruit}` | 중괄호 안 이름과 `getString` 이름이 같아야 해요. |
| `IntType`으로 등록하고 `getString("index")` | 숫자로 등록했으면 `getInt("index")`로 꺼내요. |
| 버튼을 빨리 두 번 눌러 같은 화면이 두 번 쌓임 | `navigate("이름") { launchSingleTop = true }` |
| `BackHandler { }`를 조건 없이 사용 | 뒤로 가기가 영영 안 돼요. `enabled = 조건`을 꼭 걸어 주세요. |

## 연습 문제 정답

### 연습 1. 화면 3개

```kotlin
@Composable
fun MainMenuScreen(onSettings: () -> Unit, onHelp: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("메인 메뉴", fontSize = 28.sp)
        Button(onClick = onSettings) { Text("설정") }
        Button(onClick = onHelp) { Text("도움말") }
    }
}

@Composable
fun SimplePage(title: String, onBack: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(title, fontSize = 28.sp)
        Button(onClick = onBack) { Text("뒤로 가기") }
    }
}

@Composable
fun MenuNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "menu") {
        composable("menu") {
            MainMenuScreen(
                onSettings = { navController.navigate("settings") },
                onHelp = { navController.navigate("help") }
            )
        }
        composable("settings") {
            SimplePage("설정 화면", onBack = { navController.popBackStack() })
        }
        composable("help") {
            SimplePage("도움말 화면", onBack = { navController.popBackStack() })
        }
    }
}
```

`SimplePage` 하나를 제목만 바꿔서 두 화면에 재사용했어요.

### 연습 2. 이름 입력 → 인사 화면

```kotlin
@Composable
fun NameEntryScreen(onSubmit: (String) -> Unit) {
    var name by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("이름") },
            singleLine = true
        )
        Button(onClick = { onSubmit(name.trim()) }, enabled = name.isNotBlank()) {
            Text("다음")
        }
    }
}

@Composable
fun GreetingScreen(name: String, onBack: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("반가워요, ${name}님!", fontSize = 28.sp)
        Button(onClick = onBack) { Text("다시 입력") }
    }
}

@Composable
fun GreetingNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "entry") {
        composable("entry") {
            NameEntryScreen(onSubmit = { name -> navController.navigate("greeting/$name") })
        }
        composable("greeting/{name}") { backStackEntry ->
            val name = backStackEntry.arguments?.getString("name") ?: ""
            GreetingScreen(name = name, onBack = { navController.popBackStack() })
        }
    }
}
```

### 연습 3. 퀴즈 → 결과 화면

```kotlin
@Composable
fun QuizScreen(onAnswer: (Boolean) -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("코틀린을 만든 회사는?", fontSize = 24.sp)
        Button(onClick = { onAnswer(true) }) { Text("JetBrains") }
        Button(onClick = { onAnswer(false) }) { Text("Apple") }
    }
}

@Composable
fun QuizResultScreen(correct: Boolean, onRetry: () -> Unit) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(
            text = if (correct) "정답이에요!" else "아쉬워요, 오답!",
            fontSize = 32.sp,
            color = if (correct) Color.Blue else Color.Red
        )
        Button(onClick = onRetry) { Text("다시 풀기") }
    }
}

@Composable
fun QuizNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "quiz") {
        composable("quiz") {
            QuizScreen(onAnswer = { correct -> navController.navigate("result/$correct") })
        }
        composable("result/{correct}") { backStackEntry ->
            val correct = backStackEntry.arguments?.getString("correct") == "true"
            QuizResultScreen(correct = correct, onRetry = { navController.popBackStack() })
        }
    }
}
```

`true`/`false`도 주소에는 **글자 `"true"`** 로 들어가요. 그래서 꺼낼 때 `== "true"`로 다시 `Boolean`으로 바꿨어요.

### 연습 4. (도전) 로그인 후 뒤로 못 가게 하기

```kotlin
@Composable
fun LoginNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "login") {
        composable("login") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("로그인 화면", fontSize = 28.sp)
                Button(onClick = {
                    navController.navigate("main") {
                        popUpTo("login") { inclusive = true }
                    }
                }) {
                    Text("로그인")
                }
            }
        }
        composable("main") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("메인 화면", fontSize = 28.sp)
                Text("뒤로 가기를 누르면 앱이 닫혀요.")
            }
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `popUpTo("login")` | 이동하기 전에, 쌓인 화면을 `"login"`까지 치워요. |
| `inclusive = true` | `"login"` 화면 **자신도** 치워요. |

결과: `[login]` → `[main]`. 이전 화면이 없으니 뒤로 가기를 누르면 앱이 닫혀요. 실제 로그인 화면이 이렇게 동작해요.

### 연습 5. 숫자로 넘기는 강의 화면

```kotlin
@Composable
fun LessonNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "start") {
        composable("start") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("코틀린 강의 (1~5강)", fontSize = 28.sp)
                Button(onClick = { navController.navigate("lesson/1") }) {
                    Text("1강부터 시작")
                }
            }
        }
        composable(
            route = "lesson/{number}",
            arguments = listOf(navArgument("number") { type = NavType.IntType })
        ) { backStackEntry ->
            val number = backStackEntry.arguments?.getInt("number") ?: 1
            Column(modifier = Modifier.padding(16.dp)) {
                Text("${number}강", fontSize = 40.sp)
                if (number < 5) {
                    Button(onClick = { navController.navigate("lesson/${number + 1}") }) {
                        Text("다음 강의")
                    }
                } else {
                    Text("마지막 강의예요!")
                }
            }
        }
    }
}
```

- 시작 화면에서 `"lesson/1"`로 이동하면 `{number}` 칸에 `1`이 들어가요.
- `number`가 `Int`라서 `number + 1`, `number < 5`를 바로 계산해요.
- 뒤로 가기를 누르면 4강, 3강, … 시작 화면 순서로 돌아가요. 같은 `composable` 화면이 값만 바뀌어 여러 장 쌓였기 때문이에요.

### 연습 6. 한 번에 홈으로

```kotlin
@Composable
fun ShopNav() {
    val navController = rememberNavController()

    NavHost(navController = navController, startDestination = "home") {
        composable("home") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("홈", fontSize = 28.sp)
                Button(onClick = { navController.navigate("category") { launchSingleTop = true } }) {
                    Text("카테고리 보기")
                }
            }
        }
        composable("category") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("카테고리: 문구", fontSize = 28.sp)
                Button(onClick = { navController.navigate("item") { launchSingleTop = true } }) {
                    Text("볼펜 보기")
                }
            }
        }
        composable("item") {
            Column(modifier = Modifier.padding(16.dp)) {
                Text("볼펜 1500원", fontSize = 28.sp)
                Button(onClick = { navController.popBackStack("home", inclusive = false) }) {
                    Text("홈으로")
                }
            }
        }
    }
}
```

`홈으로`를 누르면 `[home, category, item]`에서 `category`, `item`이 한 번에 치워져 `[home]`이 돼요.

### 연습 7. (도전) 두 번 눌러야 나가는 게임 화면

```kotlin
@Composable
fun GameScreen() {
    var backPressed by remember { mutableStateOf(false) }

    BackHandler(enabled = !backPressed) {
        backPressed = true
    }

    Column(modifier = Modifier.padding(16.dp)) {
        Text("게임 중...", fontSize = 28.sp)
        if (backPressed) {
            Text("한 번 더 누르면 게임을 나가요.", color = Color.Red)
            Button(onClick = { backPressed = false }) {
                Text("계속하기")
            }
        }
    }
}
```

- 처음 뒤로 가기 → `BackHandler`가 가로채서 안내를 보여 줘요. 이때 `backPressed`가 `true`가 되면서 `enabled`가 `false`로 바뀌어요.
- 두 번째 뒤로 가기 → 가로채지 않으니 원래대로 나가요.
- `계속하기`를 누르면 다시 처음 상태로 돌아가요.
