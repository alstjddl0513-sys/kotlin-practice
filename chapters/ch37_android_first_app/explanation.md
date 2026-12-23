# Chapter 37. Android Studio와 첫 앱

> 📱 드디어 **진짜 안드로이드 앱**을 만들어요! 37장부터는 VS Code가 아니라 **Android Studio**에서 실습해요.
>
> 🌐 웹사이트에서는 37~44장에 **코드 실행** 탭이 없어요. 안드로이드 앱은 웹에서 실행할 수 없거든요. 설명·따라 쓰기·연습 문제는 웹에서 읽고, 코드는 Android Studio에서 쓰고 실행하세요.

## 이번 장에서 배울 것

- Android Studio로 프로젝트 만들고 실행하기
- 안드로이드 프로젝트의 구조
- 화면을 코드로 그리는 **Jetpack Compose**의 기본: `@Composable`, `Text`, `@Preview`
- 테마에 정해진 글자 스타일 `MaterialTheme.typography`
- Composable 안에서 `if`, `for` 쓰기
- 미리보기 여러 개로 경우별 모습 비교하기

## 1. 준비물: Android Studio

**Android Studio**는 구글이 만든 안드로이드 앱 개발 프로그램이에요. 이미 설치했다면 2번으로 넘어가세요.

> ⚠️ 꽤 큰 프로그램이에요. **저장 공간 15GB 이상**이 비어 있어야 하고, 메모리(RAM)는 **8GB 이상**(16GB면 더 쾌적해요)을 권장해요. 처음 설치는 인터넷 속도에 따라 **20~40분** 걸려요.

<!-- os:windows -->

**🪟 Windows**

### ① 내려받아 설치하기

1. 브라우저에서 [developer.android.com/studio](https://developer.android.com/studio)에 들어가 **Download Android Studio** 를 눌러요.
2. 약관 맨 아래 **동의합니다** 에 체크하고 내려받아요. `android-studio-...-windows.exe` 파일이 받아져요.
3. 내려받은 파일을 실행해요. "이 앱이 디바이스를 변경할 수 있도록 허용하시겠어요?" 라고 물으면 **예** 를 눌러요.
4. 설치 프로그램은 **Next** 만 눌러 기본값으로 설치해요. (**Android Virtual Device** 항목은 체크된 그대로 두세요. 에뮬레이터에 필요해요)
5. 마지막 화면에서 **Start Android Studio** 에 체크된 채로 **Finish** 를 눌러요.

### ② 처음 켤 때 설정하기 (Setup Wizard)

1. "Import Android Studio Settings" 를 물으면 **Do not import settings** 를 고르고 **OK**
2. 통계 정보를 보낼지 물으면 아무거나 골라도 돼요.
3. **Next** 를 누르다가 **Install Type** 은 **Standard** 를 골라요.
4. **License Agreement** 화면에서는 **왼쪽 목록의 항목을 하나씩 눌러** 각각 **Accept** 를 골라요. 하나라도 빠지면 Finish 가 눌리지 않아요.
5. **Finish** 를 누르면 필요한 파일(SDK, 에뮬레이터)을 내려받아요. 끝날 때까지 기다린 뒤 **Finish** 를 눌러요.

**Welcome to Android Studio** 창이 보이면 설치 끝이에요. ✅

<!-- os:mac -->

**🍎 Mac**

### ① 내려받아 설치하기

1. 브라우저에서 [developer.android.com/studio](https://developer.android.com/studio)에 들어가 **Download Android Studio** 를 눌러요.
2. 약관 맨 아래 **동의합니다** 에 체크하고, 내 Mac에 맞는 파일을 골라 내려받아요.
   - 화면 왼쪽 위 **사과 모양 메뉴 → 이 Mac에 관하여** 에서 **"칩"** 에 `Apple M1`, `M2` 같은 글자가 있으면 **Mac with Apple chip**
   - **"프로세서"** 에 `Intel` 이 있으면 **Mac with Intel chip**
3. 내려받은 `.dmg` 파일을 열면 창이 하나 떠요. **Android Studio** 아이콘을 옆의 **Applications(응용 프로그램)** 폴더로 끌어다 놓아요.
4. 복사가 끝나면 **응용 프로그램** 폴더(또는 Launchpad)에서 **Android Studio** 를 열어요. "인터넷에서 다운로드한 앱입니다" 라고 물으면 **열기** 를 눌러요.

### ② 처음 켤 때 설정하기 (Setup Wizard)

1. "Import Android Studio Settings" 를 물으면 **Do not import settings** 를 고르고 **OK**
2. 통계 정보를 보낼지 물으면 아무거나 골라도 돼요.
3. **Next** 를 누르다가 **Install Type** 은 **Standard** 를 골라요.
4. **License Agreement** 화면에서는 **왼쪽 목록의 항목을 하나씩 눌러** 각각 **Accept** 를 골라요. 하나라도 빠지면 Finish 가 눌리지 않아요.
5. **Finish** 를 누르면 필요한 파일(SDK, 에뮬레이터)을 내려받아요. 중간에 **Mac 암호** 를 물으면 입력해요. 끝날 때까지 기다린 뒤 **Finish** 를 눌러요.

**Welcome to Android Studio** 창이 보이면 설치 끝이에요. ✅

> 💡 Dock에 고정해 두면 다음부터 열기 편해요. Android Studio가 켜져 있을 때 Dock의 아이콘을 **Control 키를 누른 채 클릭 → 옵션 → Dock에 유지** 를 고르세요.

<!-- /os -->

## 2. 새 프로젝트 만들기 ⭐ 이 설정 그대로 해 주세요

1. Android Studio를 열고 **New Project**를 눌러요.
2. **Phone and Tablet** → **Empty Activity**를 고르고 **Next**
   (Empty **Views** Activity가 아니라, 그냥 **Empty Activity**예요. 아이콘에 Compose 로고가 있어요)
3. 아래처럼 입력해요.

| 항목 | 입력할 값 | 설명 |
| --- | --- | --- |
| Name | `KotlinPractice` | 앱 이름 |
| Package name | `com.example.kotlinpractice` | 앱의 고유 주소. **연습장 파일과 똑같아야 해요!** |
| Save location | 원하는 폴더 | 이 저장소 폴더 **바깥**에 만드는 걸 추천해요 |
| Minimum SDK | API 24 | 이 버전 이상의 안드로이드 폰에서 돌아가요 |
| Build configuration language | Kotlin DSL | 기본값 그대로 |

4. **Finish**를 누르면 프로젝트가 만들어져요.
   처음에는 필요한 파일을 내려받느라 **몇 분** 걸려요. 화면 아래 진행 막대가 사라질 때까지 기다리세요.

> 37~44장은 모두 이 **KotlinPractice 프로젝트 하나**로 실습해요. 챕터마다 `MainActivity.kt` 내용을 바꿔 가며 공부해요.

## 3. 앱 실행하기

### 에뮬레이터(가상 폰) 만들기

1. 오른쪽 세로 메뉴에서 **Device Manager** (폰 모양 아이콘)를 열어요.
2. **+** → **Create Virtual Device** → **Pixel** 아무거나 고르고 **Next**
3. 시스템 이미지(안드로이드 버전)는 맨 위의 추천 버전을 내려받고 **Finish**

### 실행

화면 위쪽의 초록색 **▶ (Run)** 버튼을 눌러요. 가상 폰이 켜지고 앱이 실행돼요.

```
Hello Android!
```

이 글자가 보이면 성공이에요! 🎉

> 💡 진짜 폰으로 실행하려면 폰의 **개발자 옵션 → USB 디버깅**을 켜고 USB로 연결하면 돼요.

### 에뮬레이터가 안 켜질 때

<!-- os:windows -->

**🪟 Windows**

- **가상화가 꺼져 있는지** 확인해요. `Ctrl + Shift + Esc` 로 **작업 관리자 → 성능 → CPU** 를 열고, 오른쪽 아래 **가상화** 가 **사용** 인지 봐요.
  - **사용 안 함** 이면 컴퓨터의 BIOS 설정에서 켜야 해요. 방법은 컴퓨터마다 달라서 "내 노트북 모델 이름 + 가상화 켜기"로 검색해 보세요.
- 에뮬레이터를 켤 때 **Windows Hypervisor Platform** 을 켜라는 안내가 나오면, 시작 메뉴에서 **"Windows 기능 켜기/끄기"** 를 검색해 그 항목에 체크하고 컴퓨터를 다시 시작해요.
- 진짜 폰을 연결했는데 목록에 안 보이면, 폰 회사의 **USB 드라이버**가 필요할 수 있어요. (예: 삼성은 "삼성 USB 드라이버"를 검색해 설치해요)

<!-- os:mac -->

**🍎 Mac**

- Mac은 따로 설정할 것이 거의 없어요. 에뮬레이터를 처음 켤 때 1~2분 걸리니 조금 기다려 보세요.
- **Intel Mac** 에서 너무 느리거나 켜지지 않으면, 에뮬레이터를 만들 때 시스템 이미지를 **x86_64** 로 골랐는지 확인하세요. (Apple 칩 Mac은 **arm64** 가 맞아요. 추천 버전을 고르면 알아서 맞춰져요)
- 진짜 폰은 드라이버 없이 USB로 연결하면 돼요. 폰 화면에 "USB 디버깅을 허용할까요?" 가 뜨면 **허용** 을 눌러요.

<!-- /os -->

## 4. 프로젝트 구조

왼쪽 Project 창에서 이 파일들을 찾아보세요. (창 위쪽이 **Android** 보기로 되어 있어야 보기 편해요)

```
app
├── manifests
│   └── AndroidManifest.xml      ← 앱의 신분증 (이름, 아이콘, 첫 화면)
├── kotlin+java
│   └── com.example.kotlinpractice
│       ├── MainActivity.kt      ← ⭐ 우리가 코드를 쓸 곳
│       └── ui.theme             ← 색상, 글꼴 같은 디자인 설정
└── res                          ← 그림, 아이콘, 문자열 같은 자원
Gradle Scripts
└── build.gradle.kts (Module :app)  ← 앱 설정과 사용하는 라이브러리 목록
```

지금은 **`MainActivity.kt`만** 알면 돼요.

## 5. `MainActivity.kt` 읽어 보기

프로젝트를 만들면 생기는 코드를 조금 단순하게 정리하면 이래요.

```kotlin
package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
// ... import 여러 줄 ...

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Greeting(
                        name = "Android",
                        modifier = Modifier.padding(innerPadding)
                    )
                }
            }
        }
    }
}

@Composable
fun Greeting(name: String, modifier: Modifier = Modifier) {
    Text(text = "Hello $name!", modifier = modifier)
}
```

처음 보면 복잡하지만, **지금까지 배운 문법**으로 하나씩 읽을 수 있어요!

| 코드 | 뜻 | 배운 곳 |
| --- | --- | --- |
| `package com.example.kotlinpractice` | 이 파일이 속한 **주소**예요. 프로젝트의 Package name과 같아야 해요. | 새로 배움 |
| `import ...` | 다른 곳의 기능을 가져와요. | 35장 |
| `class MainActivity : ComponentActivity()` | `ComponentActivity`(안드로이드 화면의 기본 틀)를 **상속**받아요. | 29장 |
| `override fun onCreate(...)` | 화면이 **처음 만들어질 때** 안드로이드가 불러 주는 함수를 재정의해요. 앱의 `main` 같은 곳이에요. | 29장 |
| `savedInstanceState: Bundle?` | null일 수도 있는 매개변수예요. | 25장 |
| `setContent { ... }` | 중괄호 안에 **화면에 그릴 내용**을 써요. 뒤에 붙이는 람다예요. | 26장 |
| `MaterialTheme { }` | 구글의 디자인 규칙(Material Design)을 적용해요. | 새로 배움 |
| `Scaffold { innerPadding -> }` | 화면의 기본 뼈대예요. `innerPadding`은 상태 표시줄과 겹치지 않게 띄울 **여백**이에요. | 26장 람다 |
| `Greeting(name = "Android", ...)` | 이름 붙인 인자로 함수를 호출해요. | 18장 |
| `modifier: Modifier = Modifier` | 기본값이 있는 매개변수예요. (Modifier는 38장에서) | 18장 |

## 6. Jetpack Compose: 화면도 함수로 그려요

**Jetpack Compose**는 화면을 **코틀린 함수**로 그리는 방법이에요.

```kotlin
@Composable
fun Greeting(name: String) {
    Text(text = "Hello $name!")
}
```

| 조각 | 뜻 |
| --- | --- |
| `@Composable` | "이 함수는 **화면 조각**을 그려요"라는 표시예요. 화면을 그리는 함수에는 꼭 붙여요. |
| `fun Greeting` | 화면 조각 함수는 **대문자로 시작**하는 게 약속이에요. (클래스처럼) |
| `Text(text = "...")` | 화면에 **글자**를 그려요. 안드로이드가 미리 만들어 둔 Composable 함수예요. |

**`@Composable` 함수 안에서는 다른 `@Composable` 함수를 부를 수 있어요.** 작은 조각을 모아 큰 화면을 만들어요.

```kotlin
@Composable
fun MyScreen() {
    Greeting("민수")
    Greeting("영희")
}
```

## 7. `Text` 꾸미기

```kotlin
Text(
    text = "큰 글자",
    fontSize = 30.sp,
    color = Color.Blue,
    fontWeight = FontWeight.Bold
)
```

| 매개변수 | 뜻 | 예 |
| --- | --- | --- |
| `text` | 표시할 글자 | `"안녕"` |
| `fontSize` | 글자 크기. 숫자 뒤에 `.sp`를 붙여요. | `24.sp` |
| `color` | 글자 색 | `Color.Red`, `Color.Gray` |
| `fontWeight` | 글자 굵기 | `FontWeight.Bold` |

> `30.sp`는 33장에서 배운 **확장 프로퍼티**예요! `Int`에 `sp`라는 기능을 붙여 둔 거예요. 그래서 괄호 없이 `30.sp`로 써요.

## 8. `@Preview`: 실행하지 않고 미리 보기

```kotlin
@Preview(showBackground = true)
@Composable
fun GreetingPreview() {
    Greeting("미리보기")
}
```

`@Preview`를 붙인 함수는 앱을 실행하지 않아도 **오른쪽 Design 창**(또는 Split 창)에서 바로 모습을 볼 수 있어요.
코드를 고치면 미리보기도 바로 바뀌어요. (가끔 위쪽의 **Build & Refresh**를 눌러야 해요)

## 9. 테마에 들어 있는 글자 스타일

크기와 굵기를 매번 `fontSize`, `fontWeight`로 정하는 대신, 앱 테마(`MaterialTheme`)에 **미리 정해 둔 스타일**을 쓸 수 있어요.

```kotlin
@Composable
fun ArticleHeader() {
    Column {
        Text(text = "오늘의 코틀린", style = MaterialTheme.typography.headlineMedium)
        Text(text = "Compose 첫걸음", style = MaterialTheme.typography.titleMedium)
        Text(text = "화면을 함수로 그려 봐요.", style = MaterialTheme.typography.bodyLarge)
        Text(text = "2분 읽기", style = MaterialTheme.typography.labelSmall)
    }
}
```

| 스타일 | 언제 쓰나 |
| --- | --- |
| `headlineLarge` / `headlineMedium` / `headlineSmall` | 화면의 큰 제목 |
| `titleLarge` / `titleMedium` / `titleSmall` | 카드나 항목의 제목 |
| `bodyLarge` / `bodyMedium` / `bodySmall` | 본문 글자 |
| `labelLarge` / `labelMedium` / `labelSmall` | 버튼 글자, 작은 안내 |

- 앱 전체가 **같은 규칙**으로 글자 크기를 쓰게 돼서 깔끔해 보여요.
- `style`과 `fontSize`를 함께 쓰면 직접 적은 `fontSize`가 이겨요. 스타일을 쓰면서 색만 바꾸고 싶으면 `color`만 더 적으면 돼요.
- `Column { }`은 글자를 위에서 아래로 쌓아 주는 상자예요. (38장에서 자세히 배워요)

## 10. Composable 안에서 `if`와 `for` 쓰기

Composable도 **코틀린 함수**라서 지금까지 배운 `if`, `for`를 그대로 쓸 수 있어요.

```kotlin
@Composable
fun NameList(names: List<String>) {
    Column {
        for (name in names) {
            Text(text = "• $name")
        }
    }
}

@Composable
fun WelcomeMessage(hour: Int) {
    if (hour < 12) {
        Text(text = "좋은 아침이에요!", color = Color.Red)
    } else {
        Text(text = "좋은 오후예요!", color = Color.Blue)
    }
}
```

`NameList(listOf("민수", "영희", "철수"))`를 부르면:

```
• 민수
• 영희
• 철수
```

### 해석

- `for`가 돌 때마다 `Text`를 **하나씩 그려요.** 리스트가 5개면 글자도 5줄이에요.
- `if`는 조건에 맞는 쪽의 `Text`**만** 그려요. `hour`가 9면 빨간 "좋은 아침이에요!"만 나와요.
- 화면이 데이터에 따라 달라지는 것, 이게 Compose의 핵심이에요. 39장에서 버튼을 누를 때마다 화면이 바뀌게 만들어요.

## 11. 미리보기 여러 개 만들기

`@Preview`는 여러 개 만들 수 있어요. `name`을 붙이면 Design 창에서 구별하기 쉬워요.

```kotlin
@Preview(name = "아침", showBackground = true)
@Composable
fun MorningPreview() {
    WelcomeMessage(hour = 9)
}

@Preview(name = "오후", showBackground = true)
@Composable
fun AfternoonPreview() {
    WelcomeMessage(hour = 15)
}
```

Design 창에 "아침", "오후" 두 미리보기가 **나란히** 보여요. 앱을 실행하지 않고도 경우별 모습을 한 번에 비교할 수 있어요.

> 💡 미리보기 함수에는 매개변수를 두지 마세요. 미리보기는 값을 넣어 줄 수 없어서 보이지 않아요. 보고 싶은 값은 위처럼 **미리보기 함수 안에서** 넣어 주세요.

## 연습장 사용법 (37~44장 공통)

1. 이 챕터의 `practice.kt` 내용을 **전부 복사**해요.
2. Android Studio의 `MainActivity.kt` 내용을 **전부 지우고 붙여 넣어요.**
3. 따라 쓰기 부분은 **직접 타자로** 입력해요. (복사해도 되는 건 1~2번에서 파일을 통째로 붙여 넣는 것뿐이에요!)
4. **▶ Run**으로 실행하거나, `@Preview`로 확인해요.

> ⚠️ 붙여 넣었는데 빨간 줄이 생기면, 프로젝트를 만들 때 Package name을 `com.example.kotlinpractice`로 했는지 확인하세요.
> 다르게 만들었다면 `practice.kt`의 첫 줄 `package ...`만 내 프로젝트 것으로 바꾸면 돼요.

## 실행해 보면

따라 쓰기를 마치고 ▶ Run을 누르면 에뮬레이터에 이런 화면이 나와요.

```
┌────────────────────────────┐
│ Hello 민수!                │
│ Hello 영희!                │
│ 큰 글자        ← 파란색, 굵게, 크게 │
│                            │
│                            │
└────────────────────────────┘
```

- 글자가 **위에서 아래로** 차례대로 쌓여요. `Column` 안에 넣었기 때문이에요. (38장에서 자세히 배워요)
- 글자가 화면 **왼쪽 끝에 딱 붙어** 있죠? 여백을 주는 방법(`Modifier.padding`)도 38장에서 배워요.
- 화면이 하얗게만 나오면 `setContent` 안의 `Greeting("민수")` 같은 줄의 `//`를 지웠는지 확인하세요.

## 꼭 기억할 것

1. 앱의 시작은 `MainActivity`의 `onCreate`, 화면은 `setContent { }` 안에 그려요.
2. 화면 조각 함수에는 `@Composable`, 이름은 대문자로 시작
3. 글자는 `Text(text = "...")`, 크기 `fontSize = 20.sp`, 색 `color = Color.Red`
4. `@Preview`로 실행하지 않고 미리 볼 수 있어요.
5. 글자 크기는 테마 스타일로도: `style = MaterialTheme.typography.bodyLarge`
6. Composable 안에서도 `if`, `for`를 그대로 써요. 조건과 데이터에 따라 그려지는 화면이 달라져요.
7. `@Preview(name = "...")`로 미리보기를 여러 개 만들어 경우별 모습을 비교할 수 있어요.

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| `@Composable`을 빼먹음 | `@Composable invocations can only happen from the context of a @Composable function` 에러가 나요. 화면 함수에는 꼭 붙이세요. |
| `fontSize = 30` | 단위가 필요해요. → `30.sp` |
| 빨간 글씨로 `Unresolved reference 'sp'.` | import가 빠졌어요. 빨간 글자에 커서를 두고 `Alt + Enter` → Import를 누르면 자동으로 추가돼요. |
| 프로젝트를 만들자마자 빨간 줄이 가득 | 아직 Gradle이 준비 중이에요. 아래 진행 막대가 끝날 때까지 기다리세요. |
| 미리보기가 안 보임 | 오른쪽 위 **Split** 또는 **Design** 버튼을 누르고, **Build & Refresh** |
| `for`로 `Text`를 여러 개 그렸더니 글자가 겹침 | 겹치지 않게 `Column { }`으로 감싸세요. |
| `style`을 줬는데 `fontSize`도 줘서 크기가 안 바뀜 | 직접 적은 `fontSize`가 스타일보다 우선이에요. 하나만 쓰세요. |
| `fun MyPreview(name: String)`에 `@Preview` | 미리보기 함수는 매개변수 없이 만들고, 값은 안에서 넣어 주세요. |

> 💡 **`Alt + Enter`는 안드로이드 스튜디오에서 아주 자주 쓰는 키**예요. 빨간 줄이 생기면 먼저 눌러 보세요. 해결 방법을 제안해 줄 때가 많아요.
> Mac에서는 **`⌥ Option + Return`** 이에요. 이 교재에 `Alt + Enter`가 나오면 Mac은 이 키를 누르세요.

## 연습 문제 정답

### 연습 1. 자기소개 화면

```kotlin
@Composable
fun Introduce() {
    Text(text = "안녕하세요!")
    Text(text = "저는 김코틀이에요.")
    Text(text = "안드로이드 개발자가 될 거예요.")
}
```

`setContent`의 `Column { }` 안에서 `Introduce()`를 호출해요. (`Column`은 위에서 아래로 쌓아 주는 상자예요. 38장에서 배워요)

### 연습 2. 꾸민 글자

```kotlin
@Composable
fun Title() {
    Text(
        text = "코틀린 연습장",
        fontSize = 32.sp,
        color = Color.Blue,
        fontWeight = FontWeight.Bold
    )
}
```

### 연습 3. 매개변수가 있는 Composable

```kotlin
@Composable
fun ProfileLine(name: String, job: String) {
    Text(text = "$name - $job", fontSize = 20.sp)
}

@Composable
fun Team() {
    ProfileLine(name = "민수", job = "안드로이드 개발자")
    ProfileLine(name = "영희", job = "디자이너")
    ProfileLine(name = "철수", job = "기획자")
}
```

### 연습 4. 미리보기 만들기

```kotlin
@Preview(showBackground = true)
@Composable
fun TeamPreview() {
    Team()
}
```

> 미리보기에서 글자가 겹쳐 보이면 정상이에요. `Column`으로 감싸지 않으면 같은 자리에 겹쳐 그려지거든요. 다음 장에서 해결해요!

### 연습 5. 테마 스타일로 제목과 본문

```kotlin
@Composable
fun TitleAndBody() {
    Column {
        Text(text = "코틀린 연습장", style = MaterialTheme.typography.headlineLarge)
        Text(text = "37장: 첫 안드로이드 앱", style = MaterialTheme.typography.titleMedium)
        Text(text = "오늘은 화면에 글자를 그려 봤어요.", style = MaterialTheme.typography.bodyMedium)
    }
}
```

### 연습 6. `for`로 구구단 그리기

```kotlin
@Composable
fun TimesTable(dan: Int) {
    Column {
        Text(text = "${dan}단", fontWeight = FontWeight.Bold)
        for (i in 1..9) {
            Text(text = "$dan x $i = ${dan * i}")
        }
    }
}
```

`setContent`에서 `TimesTable(dan = 7)`을 부르면 7단 9줄이 그려져요. 숫자만 바꾸면 다른 단이 나와요.

### 연습 7. `if`로 점수 결과 보여 주기

```kotlin
@Composable
fun ScoreResult(score: Int) {
    if (score >= 60) {
        Text(text = "${score}점: 합격!", color = Color.Blue, fontSize = 24.sp)
    } else {
        Text(text = "${score}점: 불합격", color = Color.Red, fontSize = 24.sp)
    }
}

@Preview(name = "합격", showBackground = true)
@Composable
fun PassPreview() {
    ScoreResult(score = 85)
}

@Preview(name = "불합격", showBackground = true)
@Composable
fun FailPreview() {
    ScoreResult(score = 40)
}
```

미리보기 두 개로 합격일 때와 불합격일 때 모습을 한 번에 확인할 수 있어요.
