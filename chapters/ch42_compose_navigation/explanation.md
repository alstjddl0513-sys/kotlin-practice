# Chapter 42. 화면 이동 (Navigation)

## 이번 장에서 배울 것

- 여러 화면을 오가는 **Navigation Compose**
- 화면에 이름(**route**)을 붙이고 이동하기 (`navigate`)
- 뒤로 가기 (`popBackStack`)
- 다음 화면에 **값 넘겨주기** (`"detail/{name}"`)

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

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `rememberNavController`, `NavHost`가 빨간 줄 | 라이브러리를 추가하고 **Sync Now**를 눌렀는지 확인하세요. 그다음 `Alt + Enter`로 import. |
| `(Project: ...)` 쪽 `build.gradle.kts`에 추가 | **`(Module :app)`** 파일에 넣어야 해요. |
| 앱이 꺼지며 `Navigation destination ... cannot be found` | `navigate("이름")`의 이름이 `composable("이름")`과 **한 글자라도** 다르면 생겨요. 오타를 확인하세요. |
| 화면 안에서 `navController`를 직접 사용 | 화면에는 `onBack: () -> Unit` 같은 함수만 넘기면 깔끔해요. |
| `getString("name")`인데 route는 `{fruit}` | 중괄호 안 이름과 `getString` 이름이 같아야 해요. |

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
