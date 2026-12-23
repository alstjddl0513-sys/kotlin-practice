# Chapter 40. 입력받기 (`TextField`)

## 이번 장에서 배울 것

- 사용자가 글자를 입력하는 **`TextField`**
- 입력값을 상태로 다루는 방법
- 숫자 입력 키보드, 입력 검사 (25장 `toIntOrNull` 활용)

## 1. `OutlinedTextField` 기본

07장에서 콘솔은 `readln()`으로 입력을 받았죠? 앱에서는 **입력 칸**을 화면에 놓아요.

```kotlin
@Composable
fun NameInput() {
    var name by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = name,
            onValueChange = { name = it },
            label = { Text("이름") }
        )
        Text("안녕하세요, ${name}님!")
    }
}
```

글자를 칠 때마다 아래 인사말이 **실시간으로** 바뀌어요.

### 해석

| 조각 | 뜻 |
| --- | --- |
| `var name by remember { mutableStateOf("") }` | 입력된 글자를 담을 상태. 처음엔 빈 문자열이에요. (39장) |
| `value = name` | 입력 칸에 **보여 줄 글자**예요. |
| `onValueChange = { name = it }` | 사용자가 글자를 바꿀 때마다 불려요. `it`에 **새 글자 전체**가 들어와요. 그걸 상태에 저장해요. |
| `label = { Text("이름") }` | 입력 칸 위에 붙는 이름표예요. |

### ⚠️ 왜 직접 저장해야 할까?

`TextField`는 **스스로 글자를 기억하지 않아요.** 항상 `value`로 받은 글자만 보여 줘요.

1. 사용자가 "민" 입력 → `onValueChange("민")` 호출 → `name = "민"`
2. 상태가 바뀜 → 다시 그림 → `value = "민"`이 입력 칸에 보임

`onValueChange`에서 `name = it`을 빼먹으면 **아무리 쳐도 글자가 안 써져요.**

## 2. `TextField` 종류

| 이름 | 모습 |
| --- | --- |
| `OutlinedTextField` | 테두리가 있는 입력 칸 (이 교재에서 주로 써요) |
| `TextField` | 배경이 채워진 입력 칸 |

쓰는 방법은 똑같아요.

## 3. 자주 쓰는 설정

```kotlin
OutlinedTextField(
    value = age,
    onValueChange = { age = it },
    label = { Text("나이") },
    placeholder = { Text("숫자만 입력하세요") },
    singleLine = true,
    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
    modifier = Modifier.fillMaxWidth()
)
```

| 설정 | 뜻 |
| --- | --- |
| `placeholder` | 입력 칸이 **비어 있을 때** 흐리게 보이는 안내 글자 |
| `singleLine = true` | 한 줄만 입력 (Enter로 줄 바꿈 안 됨) |
| `keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)` | **숫자 키보드**가 올라와요 |
| `isError = true` | 입력 칸을 빨간색으로 (잘못된 입력 표시) |

## 4. 숫자 입력받아 계산하기 ⭐

`TextField`의 값은 언제나 **문자열**이에요. (07장 `readln()`과 같아요)
숫자로 쓰려면 `toIntOrNull()`(25장)로 바꿔요. 사용자가 아직 아무것도 안 썼거나, 이상한 걸 쓸 수도 있으니까요.

```kotlin
@Composable
fun AgeCalculator() {
    var ageText by remember { mutableStateOf("") }
    val age = ageText.toIntOrNull()

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = ageText,
            onValueChange = { ageText = it },
            label = { Text("나이") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
            isError = ageText.isNotEmpty() && age == null
        )
        if (age != null) {
            Text("내년에는 ${age + 1}살이에요!")
        } else if (ageText.isNotEmpty()) {
            Text("숫자만 입력해 주세요.", color = Color.Red)
        }
    }
}
```

- `val age = ageText.toIntOrNull()` → 숫자면 `Int`, 아니면 `null`
- `isError = ageText.isNotEmpty() && age == null` → 뭔가 썼는데 숫자가 아니면 빨간 칸
- `if (age != null)` → 25장 스마트 캐스트 덕분에 안에서 `age + 1`을 바로 쓸 수 있어요.

> 💡 `val age`는 `remember`를 안 썼죠? `ageText`(상태)만 기억하면, `age`는 다시 그릴 때마다 **계산해서 얻을 수 있어서**예요. 계산으로 얻을 수 있는 값은 상태로 만들지 않아요.

## 5. 버튼과 함께: 입력 → 확인 → 결과

```kotlin
@Composable
fun GreetingForm() {
    var input by remember { mutableStateOf("") }
    var savedName by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = input,
            onValueChange = { input = it },
            label = { Text("이름을 입력하세요") },
            singleLine = true
        )
        Button(
            onClick = {
                savedName = input
                input = ""
            },
            enabled = input.isNotBlank()
        ) {
            Text("확인")
        }
        if (savedName.isNotEmpty()) {
            Text("반가워요, ${savedName}님!", fontSize = 20.sp)
        }
    }
}
```

- `enabled = input.isNotBlank()` → 아무것도 안 썼거나 띄어쓰기만 있으면 버튼이 비활성화돼요.
- 버튼을 누르면 이름을 `savedName`에 옮기고, 입력 칸은 비워요.

## 실행해 보면

입력 칸을 누르면 아래에서 **키보드**가 올라와요.

```
┌ 이름 ───────────────┐
│ Minsu               │
└─────────────────────┘
안녕하세요, Minsu님!          ← 칠 때마다 바로바로 바뀌어요

┌ 나이 ───────────────┐  ← 숫자가 아니면 빨간 테두리
│ abc                 │
└─────────────────────┘
숫자만 입력해 주세요.         ← 빨간 글씨

┌ 이름을 입력하세요 ──┐
│ Kotlin              │
└─────────────────────┘
[확인]                        ← 비어 있으면 회색(꺼짐)
반가워요, Kotlin님!           ← 확인을 누르면 나타나고, 입력 칸은 비워져요
```

- 처음에 아무것도 안 쓰면 "안녕하세요, 님!"이라고 나와요. 이상해 보이지만 **빈 문자열**이 들어가서 그래요. 연습으로 `if (name.isNotEmpty())`일 때만 인사하게 고쳐 봐도 좋아요.
- 나이 칸을 누르면 **숫자 키보드**가 올라와요. 그런데 숫자 키보드에도 `.`, `-`, `,`, 띄어쓰기 키가 있어요! 그래서 `toInt()` 대신 꼭 `toIntOrNull()`을 써야 해요.
- 키보드가 화면을 가리면 폰의 **뒤로 가기**를 한 번 누르면 키보드만 내려가요.
- 에뮬레이터에서는 컴퓨터 키보드로 바로 입력할 수 있어요. 한글은 에뮬레이터 설정에서 한국어 키보드를 추가해야 해서, 연습할 땐 영어로 입력해도 괜찮아요.

## 꼭 기억할 것

1. `OutlinedTextField(value = 상태, onValueChange = { 상태 = it }, label = { Text("...") })`
2. `onValueChange`에서 상태에 저장해야 글자가 써져요.
3. 입력값은 항상 문자열 → 숫자는 `toIntOrNull()` / `toDoubleOrNull()`
4. 숫자 키보드: `keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)`

## 자주 하는 실수

| 실수 | 해결 |
| --- | --- |
| 글자를 쳐도 안 써짐 | `onValueChange = { name = it }`에서 저장을 빼먹었어요. |
| `value = 0` (숫자 상태) | `value`는 문자열이어야 해요. 문자열 상태로 받고 계산할 때 바꾸세요. |
| `ageText.toInt()` 사용 | 비어 있거나 글자면 **앱이 꺼져요.** `toIntOrNull()`을 쓰세요. |
| `KeyboardOptions` 빨간 줄 | `Alt + Enter`로 import (`androidx.compose.foundation.text.KeyboardOptions`) |

## 연습 문제 정답

### 연습 1. 글자 수 세기

```kotlin
@Composable
fun CharCounter() {
    var text by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = text,
            onValueChange = { text = it },
            label = { Text("자기소개") },
            modifier = Modifier.fillMaxWidth()
        )
        Text("${text.length} / 50자", color = if (text.length > 50) Color.Red else Color.Gray)
    }
}
```

### 연습 2. 두 수 더하기

```kotlin
@Composable
fun AddCalculator() {
    var aText by remember { mutableStateOf("") }
    var bText by remember { mutableStateOf("") }
    val a = aText.toIntOrNull()
    val b = bText.toIntOrNull()

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = aText,
            onValueChange = { aText = it },
            label = { Text("첫 번째 숫자") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)
        )
        OutlinedTextField(
            value = bText,
            onValueChange = { bText = it },
            label = { Text("두 번째 숫자") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number)
        )
        if (a != null && b != null) {
            Text("$a + $b = ${a + b}", fontSize = 24.sp)
        } else {
            Text("두 숫자를 입력하세요.", color = Color.Gray)
        }
    }
}
```

### 연습 3. BMI 계산기

```kotlin
@Composable
fun BmiCalculator() {
    var heightText by remember { mutableStateOf("") }
    var weightText by remember { mutableStateOf("") }
    var result by remember { mutableStateOf("") }

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = heightText,
            onValueChange = { heightText = it },
            label = { Text("키 (cm)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
        )
        OutlinedTextField(
            value = weightText,
            onValueChange = { weightText = it },
            label = { Text("몸무게 (kg)") },
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
        )
        Button(onClick = {
            val height = heightText.toDoubleOrNull()
            val weight = weightText.toDoubleOrNull()
            result = if (height == null || weight == null || height <= 0) {
                "키와 몸무게를 숫자로 입력해 주세요."
            } else {
                val bmi = weight / ((height / 100) * (height / 100))
                val level = when {
                    bmi < 18.5 -> "저체중"
                    bmi < 23.0 -> "정상"
                    bmi < 25.0 -> "과체중"
                    else -> "비만"
                }
                "BMI ${"%.1f".format(bmi)} → $level"
            }
        }) {
            Text("계산하기")
        }
        Text(result, fontSize = 20.sp)
    }
}
```

`"%.1f".format(bmi)`는 소수점 **첫째 자리까지만** 보여 주는 방법이에요. (`22.857...` → `"22.9"`)

### 연습 4. (도전) 비밀번호 확인

```kotlin
@Composable
fun PasswordCheck() {
    var password by remember { mutableStateOf("") }
    var confirm by remember { mutableStateOf("") }
    val isMatch = password.isNotEmpty() && password == confirm
    val isLongEnough = password.length >= 8

    Column(modifier = Modifier.padding(16.dp)) {
        OutlinedTextField(
            value = password,
            onValueChange = { password = it },
            label = { Text("비밀번호 (8자 이상)") },
            visualTransformation = PasswordVisualTransformation(),
            isError = password.isNotEmpty() && !isLongEnough
        )
        OutlinedTextField(
            value = confirm,
            onValueChange = { confirm = it },
            label = { Text("비밀번호 확인") },
            visualTransformation = PasswordVisualTransformation(),
            isError = confirm.isNotEmpty() && !isMatch
        )
        Button(onClick = { }, enabled = isMatch && isLongEnough) {
            Text("가입하기")
        }
    }
}
```

`visualTransformation = PasswordVisualTransformation()` → 입력한 글자를 `•••`로 가려요.
