# Chapter 35. 코루틴 기초

## 이번 장에서 배울 것

- 오래 걸리는 일을 기다리는 동안 **다른 일도 하게 해 주는** 코루틴
- `runBlocking`, `launch`, `delay`, `suspend`
- `repeat`와 `launch`로 코루틴 **여러 개를 한꺼번에** 출발시키기
- 코루틴이 끝날 때까지 기다리는 **`join()`**
- 코루틴은 **수천 개를 만들어도 가볍다**는 것

## ⚙️ 실행 준비 (이번 장과 다음 장만 필요해요)

코루틴은 코틀린 기본 설치에 들어 있지 않은 **라이브러리**가 필요해요.
이 라이브러리 파일(`kotlinx-coroutines-core-jvm-1.9.0.jar`)은 교재의 `libs/` 폴더에 함께 들어 있어요.
(혹시 없다면 [libs/README.md](../../libs/README.md)를 보고 내려받으세요)

실행 명령도 조금 길어져요. 라이브러리 위치(`-cp`, classpath)를 알려 줘야 하거든요.

<!-- os:windows -->

**🪟 Windows**

```powershell
kotlinc -cp libs/kotlinx-coroutines-core-jvm-1.9.0.jar chapters/ch35_coroutine_basics/practice.kt -include-runtime -d out.jar
java -cp "out.jar;libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
```

- 둘째 줄의 `out.jar`와 라이브러리 사이는 **`;`(세미콜론)** 으로 구분해요.
- VS Code 기본 터미널(PowerShell) 기준이에요. Git Bash에서는 구분 기호 때문에 동작하지 않을 수 있어요.

<!-- os:mac -->

**🍎 Mac**

```bash
kotlinc -cp libs/kotlinx-coroutines-core-jvm-1.9.0.jar chapters/ch35_coroutine_basics/practice.kt -include-runtime -d out.jar
java -cp "out.jar:libs/kotlinx-coroutines-core-jvm-1.9.0.jar" PracticeKt
```

- 둘째 줄의 `out.jar`와 라이브러리 사이는 **`:`(콜론)** 으로 구분해요. Windows의 `;`를 쓰면 실행이 안 돼요.

<!-- /os -->

- 첫 줄: 컴파일할 때 라이브러리를 함께 참고해요.
- 둘째 줄: 실행할 때 `out.jar`와 라이브러리를 **둘 다** 써요.
- `PracticeKt`는 `practice.kt` 파일의 `main`을 가리키는 이름이에요. (파일 이름 첫 글자를 대문자로 + `Kt`)

> 🌐 웹사이트의 **코드 실행** 탭과 채점에서는 실행기가 `libs/`의 라이브러리를 알아서 함께 써요. 이 준비 없이 바로 실행하면 돼요.

> 📱 안드로이드 프로젝트에는 코루틴이 이미 들어 있어서, 37장부터는 이런 준비가 필요 없어요.

## 코루틴이 왜 필요할까?

음식점 주방을 생각해 보세요.

- **코루틴이 없으면**: 요리사가 라면 물이 끓을 때까지 **3분 동안 가만히 서서** 기다려요. 그동안 다른 손님 주문은 못 받아요.
- **코루틴이 있으면**: 물을 올려놓고, **끓는 동안 김밥을 말아요.** 물이 끓으면 다시 라면으로 돌아와요.

앱에서도 똑같아요. 인터넷에서 데이터를 받아 오는 데 2초가 걸릴 때, 그동안 **화면이 멈춰 버리면** 사용자는 앱이 고장 난 줄 알아요.
코루틴을 쓰면 데이터를 기다리는 동안에도 화면은 부드럽게 움직여요.

## 1. 첫 코루틴

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    launch {
        delay(1000)
        println("1초 뒤: 라면 완성!")
    }
    println("바로: 김밥 말기 시작")
}
```

실행 결과:

```
바로: 김밥 말기 시작
1초 뒤: 라면 완성!
```

코드에서는 라면이 **먼저** 적혀 있는데, 김밥이 **먼저** 출력됐어요!

### 해석

| 조각 | 뜻 |
| --- | --- |
| `import kotlinx.coroutines.*` | 코루틴 라이브러리의 기능을 가져와요. 파일 맨 위에 써요. |
| `fun main() = runBlocking { }` | "이 안에서 코루틴을 쓸 거고, 안의 일이 **모두 끝날 때까지** 프로그램을 끝내지 마"예요. |
| `launch { }` | 새 코루틴을 **출발**시켜요. 이 안의 일은 **따로** 진행되고, 바로 다음 줄로 넘어가요. |
| `delay(1000)` | 1000밀리초(=1초) 동안 **기다려요**. 기다리는 동안 다른 코루틴이 일할 수 있어요. |

### 실행 순서 따라가기

1. `launch`로 "라면" 코루틴을 출발시켜요. → 기다리지 않고 바로 다음 줄로!
2. `println("바로: 김밥 말기 시작")` 출력
3. 라면 코루틴은 `delay(1000)`으로 1초 기다린 뒤 `println("1초 뒤: 라면 완성!")` 출력
4. `runBlocking`은 안의 코루틴이 다 끝나야 끝나요. 그래서 라면이 출력된 뒤 프로그램 종료

> ⚠️ `runBlocking { }` 안의 **마지막 줄이 `launch { }`**면 실행이 안 돼요. 컴파일은 되는데, 실행하면 `main`을 찾을 수 없다는 에러(`기본 메소드를 찾을 수 없습니다` 또는 `Main method not found`)가 나요.
> `fun main() = runBlocking { }`에서는 마지막 줄의 값이 `main`이 돌려주는 값이 되는데, `launch`는 값(`Job`)을 돌려주거든요. 그러면 코틀린이 이 `main`을 프로그램 시작점으로 보지 않아요.
> 그럴 땐 **`fun main(): Unit = runBlocking {`**처럼 `: Unit`(돌려주는 값 없음, 16장)을 붙이면 돼요. 연습장 파일은 처음부터 이렇게 써 뒀어요.

## 2. 여러 코루틴을 동시에

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    launch {
        delay(3000)
        println("라면 완성 (3초)")
    }
    launch {
        delay(1000)
        println("계란 완성 (1초)")
    }
    launch {
        delay(2000)
        println("김밥 완성 (2초)")
    }
    println("요리 시작!")
}
```

실행 결과:

```
요리 시작!
계란 완성 (1초)
김밥 완성 (2초)
라면 완성 (3초)
```

세 가지를 **동시에** 시작해서, 짧게 걸리는 것부터 끝나요.
전부 끝나는 데 1 + 2 + 3 = 6초가 아니라 **3초**면 돼요!

## 3. `delay` vs `Thread.sleep`

| | `delay(1000)` | `Thread.sleep(1000)` |
| --- | --- | --- |
| 비유 | 물 끓는 동안 **다른 요리** 하기 | 물 끓는 동안 **멍하니 서 있기** |
| 기다리는 동안 다른 코루틴 | ⭕ 일할 수 있어요 | ❌ 모두 멈춰요 |

코루틴 안에서는 항상 `delay`를 쓰세요.

## 4. `suspend` 함수: 기다릴 수 있는 함수

`delay`를 쓰는 코드를 함수로 빼면 에러가 나요.

```kotlin
fun boilWater() {
    delay(1000)   // ❌ 에러! delay 는 아무 데서나 못 써요.
}
```

함수 앞에 **`suspend`** 를 붙여야 해요.

```kotlin
import kotlinx.coroutines.*

suspend fun boilWater() {
    println("물 올림")
    delay(1000)
    println("물 끓음")
}

fun main() = runBlocking {
    boilWater()
    println("라면 넣기")
}
```

실행 결과:

```
물 올림
물 끓음
라면 넣기
```

| 조각 | 뜻 |
| --- | --- |
| `suspend fun` | "이 함수는 중간에 **잠깐 멈춰서 기다릴 수 있어요**"라는 표시예요. suspend는 "일시 정지"라는 뜻이에요. |

규칙: **`suspend` 함수는 코루틴 안이나 다른 `suspend` 함수 안에서만** 부를 수 있어요.

> 💡 같은 코루틴 안에서 `suspend` 함수를 부르면 **끝날 때까지 기다린 뒤** 다음 줄로 가요. (위 예제처럼 차례대로)
> 동시에 진행하고 싶으면 `launch`로 감싸요.

## 5. `suspend` + `launch` 함께 쓰기

```kotlin
import kotlinx.coroutines.*

suspend fun cook(name: String, seconds: Int) {
    println("$name 시작")
    delay(seconds * 1000L)
    println("$name 완성!")
}

fun main() = runBlocking {
    launch { cook("라면", 3) }
    launch { cook("계란", 1) }
    println("주문 두 개 받음")
}
```

실행 결과:

```
주문 두 개 받음
라면 시작
계란 시작
계란 완성!
라면 완성!
```

- `seconds * 1000L` → `delay`는 `Long` 자료형을 받아요. `L`을 붙이면 `Long`이 돼요. (04장)

## 6. `repeat` + `launch`: 한꺼번에 여러 개 출발

`launch`를 여러 번 쓰는 대신 `repeat` 안에 넣으면 코루틴을 한꺼번에 출발시킬 수 있어요.

```kotlin
fun main() = runBlocking {
    repeat(3) { i ->
        launch {
            delay((3 - i) * 500L)
            println("${i + 1}번 손님 주문 완료")
        }
    }
    println("주문 3개 접수")
}
```

실행 결과:

```
주문 3개 접수
3번 손님 주문 완료
2번 손님 주문 완료
1번 손님 주문 완료
```

### 해석

- `i`는 0, 1, 2예요. 기다리는 시간은 `(3 - i) * 500L` → 1번 손님 1.5초, 2번 손님 1초, 3번 손님 0.5초
- 세 코루틴이 **동시에** 기다리니까 일찍 끝나는 3번 손님부터 출력돼요. 전체는 약 1.5초 걸려요. (차례대로였다면 3초)
- 출발만 시키고 바로 다음 줄로 가니까 `주문 3개 접수`가 가장 먼저 나와요.

## 7. `join()`: 끝날 때까지 기다리기

`launch`는 출발시키고 바로 다음 줄로 가요. 그런데 "다운로드가 **끝나야** 설치를 시작"하는 것처럼 기다려야 할 때가 있어요.
`launch`가 돌려주는 **Job**(작업 표)에 `join()`을 하면 그 코루틴이 끝날 때까지 기다려요.

```kotlin
fun main() = runBlocking {
    val downloadJob = launch {
        println("다운로드 시작")
        delay(1000)
        println("다운로드 끝")
    }
    println("기다리는 중...")
    downloadJob.join()          // 여기서 다운로드가 끝날 때까지 기다려요
    println("설치 시작")
}
```

실행 결과:

```
기다리는 중...
다운로드 시작
다운로드 끝
설치 시작
```

`join()`이 없으면 `설치 시작`이 `다운로드 시작`보다 먼저 나와요. 순서를 지켜야 하는 일에는 `join()`을 써요.

> 💡 Job으로는 기다리기(`join`) 말고 **취소하기**(`cancel`)도 할 수 있어요. 36장에서 배워요.

## 8. 코루틴은 아주 가벼워요

코루틴을 **만 개** 만들어도 괜찮아요.

```kotlin
fun main() = runBlocking {
    var finished = 0
    val jobs = List(10000) {
        launch {
            delay(1000)
            finished++
        }
    }
    jobs.joinAll()
    println("끝난 코루틴: ${finished}개")
}
```

실행하면 **1초쯤 뒤에** `끝난 코루틴: 10000개`가 출력돼요.

### 해석

- `List(10000) { ... }` → 중괄호 안을 10000번 실행해서 그 결과로 리스트를 만들어요. 여기서는 Job 10000개가 담긴 리스트예요.
- `jobs.joinAll()` → 리스트에 있는 Job이 **모두** 끝날 때까지 기다려요.
- 만 개가 1초씩 기다리는데 전체도 1초쯤이에요. 모두 **동시에** 기다리니까요.
- 같은 일을 `Thread.sleep`을 쓰는 진짜 스레드 만 개로 하면 컴퓨터가 몹시 힘들어해요. 코루틴은 기다리는 동안 자리를 비켜 주기 때문에 가벼워요.

## 꼭 기억할 것

1. 코루틴 = 기다리는 동안 다른 일도 할 수 있게 해 주는 것
2. `runBlocking { }` 안에서 `launch { }`로 코루틴을 출발시켜요.
3. 기다릴 때는 `delay(밀리초)` — `Thread.sleep`은 쓰지 마세요.
4. `delay`를 쓰는 함수에는 `suspend`를 붙여요.
5. `repeat(n) { i -> launch { } }`로 코루틴 여러 개를 한꺼번에 출발시킬 수 있어요.
6. `val job = launch { }` → `job.join()`으로 끝날 때까지 기다려요. 여러 개는 `joinAll()`
7. 코루틴은 가벼워서 수천, 수만 개를 만들어도 괜찮아요.

## 자주 하는 실수

| 실수한 코드 | 왜 틀렸나 |
| --- | --- |
| `import` 줄을 빼먹음 | `launch`, `delay`를 찾을 수 없다는 에러가 나요. |
| 일반 `fun` 안에서 `delay` | `suspend fun`이어야 해요. |
| `runBlocking` 없이 `main`에서 `launch` | 코루틴을 시작할 곳이 없어요. `fun main() = runBlocking { }` |
| `fun main() = runBlocking { }`의 마지막 줄이 `launch { }` | `main`이 `Job`을 돌려주게 돼서 실행할 때 `main`을 못 찾아요. `fun main(): Unit = runBlocking { }` |
| `kotlinc` 할 때 `-cp` 빼먹음 | `unresolved reference 'kotlinx'.` 에러가 나요. |
| 실행할 때 `java -jar out.jar` | 라이브러리를 못 찾아요. `java -cp "out.jar;libs/..." PracticeKt` (Mac은 `;` 대신 `:`) |
| `launch` 다음 줄이 코루틴이 끝난 뒤에 실행될 거라 기대 | `launch`는 출발만 시키고 바로 다음 줄로 가요. 기다리려면 `join()` |
| `delay((3 - i) * 500)` | `Int`끼리 곱하면 `Int`라서 `none of the following candidates is applicable` 컴파일 에러가 나요. `delay`에는 `Long`을 넘겨야 해요. → `500L` |
| `jobs.joinAll()` 없이 바로 `finished` 출력 | 코루틴이 아직 안 끝나서 `0`이 나와요. |

## 연습 문제 정답

### 연습 1. 카운트다운

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    for (i in 3 downTo 1) {
        println(i)
        delay(1000)
    }
    println("발사!")
}
```

### 연습 2. 동시에 다운로드하기

```kotlin
import kotlinx.coroutines.*

suspend fun download(file: String, seconds: Int) {
    println("$file 다운로드 시작")
    delay(seconds * 1000L)
    println("$file 다운로드 완료 (${seconds}초)")
}

fun main(): Unit = runBlocking {   // 마지막 줄이 launch 라서 : Unit 을 붙여요
    launch { download("사진.jpg", 2) }
    launch { download("음악.mp3", 3) }
    launch { download("문서.pdf", 1) }
}
```

실행 결과 (3초면 모두 끝나요):

```
사진.jpg 다운로드 시작
음악.mp3 다운로드 시작
문서.pdf 다운로드 시작
문서.pdf 다운로드 완료 (1초)
사진.jpg 다운로드 완료 (2초)
음악.mp3 다운로드 완료 (3초)
```

### 연습 3. 차례대로 vs 동시에

```kotlin
import kotlinx.coroutines.*

suspend fun task(name: String) {
    delay(1000)
    println("$name 끝")
}

fun main(): Unit = runBlocking {   // 마지막 줄이 launch 라서 : Unit 을 붙여요
    println("--- 차례대로 (3초) ---")
    task("A")
    task("B")
    task("C")

    println("--- 동시에 (1초) ---")
    launch { task("A") }
    launch { task("B") }
    launch { task("C") }
}
```

### 연습 4. (도전) 로딩 표시와 함께 데이터 불러오기

```kotlin
import kotlinx.coroutines.*

suspend fun fetchUserName(): String {
    delay(2000)          // 서버에서 받아 오는 척
    return "김코틀"
}

fun main() = runBlocking {
    println("로딩 중...")
    val name = fetchUserName()
    println("환영합니다, ${name}님!")
}
```

`suspend` 함수도 일반 함수처럼 **값을 돌려줄 수 있어요.** 안드로이드에서 서버 데이터를 받아 올 때 바로 이 모양을 써요.

### 연습 5. 택배 5개 동시에 배달하기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    repeat(5) { i ->
        launch {
            delay((i + 1) * 300L)
            println("${i + 1}번 택배 도착")
        }
    }
    println("택배 5개 출발")
}
```

실행 결과:

```
택배 5개 출발
1번 택배 도착
2번 택배 도착
3번 택배 도착
4번 택배 도착
5번 택배 도착
```

0.3초 간격으로 하나씩 도착하고, 전체는 1.5초쯤 걸려요.

### 연습 6. 집안일이 모두 끝날 때까지 기다리기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    val laundry = launch {
        delay(1000)
        println("빨래 끝 (1초)")
    }
    val dishes = launch {
        delay(2000)
        println("설거지 끝 (2초)")
    }
    laundry.join()
    dishes.join()
    println("집안일 모두 끝! 이제 쉬어요.")
}
```

실행 결과:

```
빨래 끝 (1초)
설거지 끝 (2초)
집안일 모두 끝! 이제 쉬어요.
```

두 일이 동시에 진행돼서 전체는 2초쯤이에요. `joinAll(laundry, dishes)`라고 한 줄로 써도 돼요.

### 연습 7. (도전) 코루틴 100개로 1부터 100까지 더하기

```kotlin
import kotlinx.coroutines.*

fun main() = runBlocking {
    var total = 0
    val jobs = List(100) { i ->
        launch {
            delay(100)
            total += i + 1
        }
    }
    jobs.joinAll()
    println("합계: $total")   // 합계: 5050
}
```

`List(100) { i -> ... }`의 `i`는 0부터 99까지라서 `i + 1`은 1부터 100까지예요.
코루틴 100개가 각자 자기 숫자를 더하고, `joinAll()`로 모두 끝난 다음에 출력해요.

> 💡 여기서는 `runBlocking` 안의 코루틴들이 한 줄로 번갈아 실행돼서 `total`이 정확해요. 여러 스레드에서 동시에 같은 변수를 바꾸면 값이 틀어질 수 있는데, 그건 더 나중에 배워요.
