# Chapter 43. ViewModel — 화면 데이터 맡기기

## 이번 장에서 배울 것

- 화면을 **돌리면 값이 사라지는** 문제
- 데이터를 맡아 주는 **`ViewModel`**
- `private set`으로 **바깥에서 못 바꾸게** 지키기
- `viewModelScope`로 **코루틴** 쓰기 (35~36장 복습)
- 로딩/성공/실패를 `sealed class`로 나타내기 (32장 복습)

## 0. 준비: 라이브러리 추가하기 ⚠️

42장처럼 `build.gradle.kts (Module :app)`의 `dependencies { }` 안에 한 줄을 추가하고 **Sync Now**를 눌러요.

```kotlin
dependencies {
    // ... 원래 있던 줄들은 그대로 두고 ...
    implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.9.0")
}
```

## 1. 문제: 화면을 돌리면 숫자가 0이 돼요

39장의 카운터를 실행하고 숫자를 5까지 올린 다음 **폰(에뮬레이터)을 가로로 돌려** 보세요.
(에뮬레이터 오른쪽 도구 막대의 **회전 버튼** ⟳ 을 누르면 돼요. 화면이 안 돌면 에뮬레이터 안의 설정에서 **자동 회전**을 켜 주세요.)

숫자가 **0으로 돌아가요!** 😱

화면을 돌리면 안드로이드는 화면(Activity)을 **부수고 새로 만들어요.** 그래서 `remember`로 기억한 값도 같이 사라져요.

## 2. 해결: `ViewModel`에 맡기기

`ViewModel`은 화면이 다시 만들어져도 **살아남는 보관함**이에요.

```kotlin
class CounterViewModel : ViewModel() {
    var count by mutableStateOf(0)
        private set

    fun increase() {
        count++
    }

    fun reset() {
        count = 0
    }
}
```

### 해석

| 조각 | 뜻 |
| --- | --- |
| `class CounterViewModel : ViewModel()` | `ViewModel`을 **상속**(29장)해서 만들어요. |
| `var count by mutableStateOf(0)` | 화면에 보여 줄 상태예요. 39장과 같아요. (`remember`는 필요 없어요. ViewModel 자체가 기억하니까요.) |
| `private set` | **읽기는 누구나, 바꾸기는 이 클래스 안에서만** 할 수 있어요. |
| `fun increase()` | 값을 바꾸는 방법은 **이 함수뿐**이에요. |

### 왜 `private set`을 쓸까?

화면이 `viewModel.count = 9999` 처럼 마음대로 바꾸면, 나중에 "숫자가 왜 이상하지?" 찾기 어려워요.
값을 바꾸는 길을 `increase()`, `reset()`으로 **정해 두면** 버그가 줄어요. (28장 캡슐화)

## 3. 화면에서 ViewModel 쓰기

```kotlin
@Composable
fun CounterScreen(viewModel: CounterViewModel = viewModel()) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("ViewModel 카운터: ${viewModel.count}", fontSize = 24.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { viewModel.increase() }) { Text("+1") }
            OutlinedButton(onClick = { viewModel.reset() }) { Text("초기화") }
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `viewModel: CounterViewModel = viewModel()` | 매개변수 기본값(18장)으로 ViewModel을 받아요. `viewModel()`은 **처음엔 새로 만들고, 화면을 돌린 뒤엔 있던 걸 그대로** 돌려줘요. |
| `viewModel.count` | 상태를 읽어요. 바뀌면 화면이 다시 그려져요. |
| `viewModel.increase()` | 값을 바꿀 땐 함수를 불러요. |

> `viewModel()`에 빨간 줄 → `Alt + Enter` → **`androidx.lifecycle.viewmodel.compose.viewModel`** 을 고르세요.

이제 숫자를 올리고 화면을 돌려 보세요. **숫자가 그대로예요!** 🎉

## 4. 역할 나누기

| 누가 | 하는 일 |
| --- | --- |
| **ViewModel** | 데이터를 **갖고 있고**, 바꾸는 **규칙**을 정해요. (계산, 저장, 불러오기) |
| **Composable(화면)** | 데이터를 **보여 주고**, 버튼이 눌리면 ViewModel에 **알려 줘요.** |

식당으로 치면 ViewModel은 **주방**, 화면은 **홀 직원**이에요. 홀 직원은 주문을 전하고 음식을 내갈 뿐, 요리는 주방이 해요.

## 5. `viewModelScope`로 기다리는 작업하기 ⭐

인터넷에서 데이터를 받아오는 것처럼 **시간이 걸리는 일**은 코루틴(35장)으로 해요.
ViewModel 안에는 **`viewModelScope`** 가 준비돼 있어요. ViewModel이 사라지면 그 안의 코루틴도 자동으로 멈춰요.

32장에서 배운 `sealed class`로 화면 상태를 나타내 볼게요.

```kotlin
sealed class UiState {
    object Idle : UiState()
    object Loading : UiState()
    data class Success(val message: String) : UiState()
    data class Error(val reason: String) : UiState()
}

class WeatherViewModel : ViewModel() {
    var uiState by mutableStateOf<UiState>(UiState.Idle)
        private set

    fun load() {
        uiState = UiState.Loading
        viewModelScope.launch {
            delay(2000)  // 인터넷에서 받아오는 척 2초 기다리기
            uiState = if (Random.nextBoolean()) {
                UiState.Success("오늘은 맑음, 23도")
            } else {
                UiState.Error("인터넷 연결을 확인해 주세요")
            }
        }
    }
}
```

| 조각 | 뜻 |
| --- | --- |
| `mutableStateOf<UiState>(UiState.Idle)` | `<UiState>`를 꼭 써요. 안 쓰면 `Idle`만 넣을 수 있는 상태가 돼요. |
| `viewModelScope.launch { }` | ViewModel 전용 코루틴을 시작해요. (`runBlocking`은 앱에서 쓰면 안 돼요! 화면이 멈춰요.) |
| `delay(2000)` | 2초 기다려요. 그동안에도 화면은 멈추지 않아요. |
| `Random.nextBoolean()` | `true`/`false`를 무작위로. 성공과 실패를 둘 다 볼 수 있게 했어요. |

화면에서는 `when`(12장)으로 상태마다 다르게 보여 줘요.

```kotlin
@Composable
fun WeatherScreen(viewModel: WeatherViewModel = viewModel()) {
    Column(modifier = Modifier.padding(16.dp)) {
        Button(
            onClick = { viewModel.load() },
            enabled = viewModel.uiState != UiState.Loading
        ) {
            Text("날씨 불러오기")
        }
        when (val state = viewModel.uiState) {
            UiState.Idle -> Text("버튼을 눌러 주세요.")
            UiState.Loading -> CircularProgressIndicator()
            is UiState.Success -> Text(state.message, fontSize = 22.sp)
            is UiState.Error -> Text(state.reason, color = Color.Red)
        }
    }
}
```

- `when (val state = viewModel.uiState)` → 상태를 `state`에 담아 두고 검사해요. `is UiState.Success`이면 스마트 캐스트로 `state.message`를 쓸 수 있어요.
- `CircularProgressIndicator()` → 빙글빙글 도는 **로딩 표시**예요.
- `sealed class`라서 `else`가 없어도 돼요. 빠뜨린 경우가 있으면 컴파일러가 알려 줘요.

## 실행해 보면

두 카운터를 각각 5번씩 누르고 화면을 **가로로 돌려** 봤어요.

```
[돌리기 전 (세로)]              [돌린 후 (가로)]
remember 카운터: 5              remember 카운터: 0      ← 사라졌어요!
ViewModel 카운터: 5             ViewModel 카운터: 5     ← 그대로!
```

- 이게 이 장의 핵심이에요. 꼭 직접 돌려 보세요. (에뮬레이터 오른쪽 도구 막대의 회전 버튼)
- **날씨 불러오기**를 누르면 버튼이 회색으로 꺼지고 빙글빙글 도는 표시가 나와요. 2초 뒤 "오늘은 맑음, 23도" 또는 빨간 "인터넷 연결을 확인해 주세요"가 나와요. 여러 번 눌러 보면 둘 다 볼 수 있어요.
- 날씨 결과도 화면을 돌린 뒤 **그대로 남아 있어요.** 결과(`uiState`)도 ViewModel에 있기 때문이에요.
- 가로 화면에서는 아래 내용이 잘릴 수 있어서, 연습장 `setContent`의 `Column`에 `verticalScroll`(40장)을 넣어 뒀어요. 위아래로 밀어서 보세요.

## 꼭 기억할 것

1. 화면을 돌리면 `remember` 값은 사라지지만 **ViewModel 값은 남아요.**
2. `class 이름 : ViewModel() { var 값 by mutableStateOf(...) private set }`
3. 화면에서는 `viewModel: 이름 = viewModel()`로 받아요.
4. 값은 ViewModel의 **함수**로만 바꿔요.
5. 오래 걸리는 일은 `viewModelScope.launch { }`

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `ViewModel`, `viewModel()`이 빨간 줄 | 라이브러리 추가 + **Sync Now** 후 `Alt + Enter` |
| `CounterViewModel()`로 직접 만들기 | 다시 그릴 때마다 새로 만들어져서 의미가 없어요. 꼭 `viewModel()`로 받으세요. |
| 화면에서 `viewModel.count = 5` | `private set`이라 에러가 나요. 바꾸는 함수를 만드세요. (그게 목적이에요!) |
| ViewModel 안에서 `remember` 사용 | `remember`는 Composable 안에서만 써요. ViewModel에선 `mutableStateOf`만 쓰세요. |
| `mutableStateOf(UiState.Idle)`에 `Loading`을 넣으니 에러 | `mutableStateOf<UiState>(UiState.Idle)`처럼 타입을 써 주세요. |

## 연습 문제 정답

### 연습 1. 점수판 ViewModel

```kotlin
class ScoreViewModel : ViewModel() {
    var teamA by mutableStateOf(0)
        private set
    var teamB by mutableStateOf(0)
        private set

    fun scoreA() { teamA++ }
    fun scoreB() { teamB++ }
    fun reset() {
        teamA = 0
        teamB = 0
    }
}

@Composable
fun ScoreBoard(viewModel: ScoreViewModel = viewModel()) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text("A팀 ${viewModel.teamA} : ${viewModel.teamB} B팀", fontSize = 28.sp)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Button(onClick = { viewModel.scoreA() }) { Text("A팀 +1") }
            Button(onClick = { viewModel.scoreB() }) { Text("B팀 +1") }
        }
        OutlinedButton(onClick = { viewModel.reset() }) { Text("초기화") }
    }
}
```

### 연습 2. 입력값도 ViewModel에

```kotlin
class MemoViewModel : ViewModel() {
    var input by mutableStateOf("")
        private set
    val memos = mutableStateListOf<String>()

    fun changeInput(text: String) {
        input = text
    }

    fun save() {
        if (input.isBlank()) return
        memos.add(input.trim())
        input = ""
    }
}

@Composable
fun MemoScreen(viewModel: MemoViewModel = viewModel()) {
    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = viewModel.input,
            onValueChange = { viewModel.changeInput(it) },
            label = { Text("메모") }
        )
        Button(onClick = { viewModel.save() }) { Text("저장") }
        viewModel.memos.forEach { memo ->
            Text("• $memo")
        }
    }
}
```

입력 중인 글자까지 ViewModel에 있으니, 쓰다가 화면을 돌려도 글자가 남아 있어요.
`memos`는 `val`이에요. 리스트 **자체**를 바꿔 끼우지 않고 **안의 내용만** 바꾸니까요.

### 연습 3. 카운트다운 타이머

```kotlin
class TimerViewModel : ViewModel() {
    var seconds by mutableStateOf(10)
        private set
    var running by mutableStateOf(false)
        private set

    fun start() {
        if (running) return
        running = true
        seconds = 10
        viewModelScope.launch {
            while (seconds > 0) {
                delay(1000)
                seconds--
            }
            running = false
        }
    }
}

@Composable
fun TimerScreen(viewModel: TimerViewModel = viewModel()) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(
            text = if (viewModel.seconds == 0) "끝!" else "${viewModel.seconds}초",
            fontSize = 48.sp
        )
        Button(onClick = { viewModel.start() }, enabled = !viewModel.running) {
            Text("시작")
        }
    }
}
```

`if (running) return` → 이미 돌고 있으면 또 시작하지 않아요. 안 그러면 1초에 두 번씩 줄어들어요.

### 연습 4. (도전) 로그인 흉내 내기

```kotlin
sealed class LoginState {
    object Idle : LoginState()
    object Loading : LoginState()
    data class Success(val name: String) : LoginState()
    data class Failure(val reason: String) : LoginState()
}

class LoginViewModel : ViewModel() {
    var state by mutableStateOf<LoginState>(LoginState.Idle)
        private set

    fun login(id: String, password: String) {
        state = LoginState.Loading
        viewModelScope.launch {
            delay(1500)
            state = if (id == "kotlin" && password == "1234") {
                LoginState.Success(id)
            } else {
                LoginState.Failure("아이디 또는 비밀번호가 틀렸어요")
            }
        }
    }
}

@Composable
fun LoginScreen(viewModel: LoginViewModel = viewModel()) {
    var id by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(value = id, onValueChange = { id = it }, label = { Text("아이디") })
        OutlinedTextField(value = password, onValueChange = { password = it }, label = { Text("비밀번호") })
        Button(
            onClick = { viewModel.login(id, password) },
            enabled = viewModel.state != LoginState.Loading
        ) {
            Text("로그인")
        }
        when (val s = viewModel.state) {
            LoginState.Idle -> Text("아이디: kotlin / 비밀번호: 1234")
            LoginState.Loading -> CircularProgressIndicator()
            is LoginState.Success -> Text("${s.name}님 환영해요!", color = Color.Blue)
            is LoginState.Failure -> Text(s.reason, color = Color.Red)
        }
    }
}
```

입력 칸 값은 `remember`, 로그인 결과는 ViewModel에 뒀어요. 둘 다 써도 괜찮아요.
**화면을 돌려도 꼭 남아야 하는 중요한 데이터는 ViewModel**에 두는 게 기본이에요.
