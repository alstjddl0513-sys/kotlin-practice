# libs 폴더

코틀린 기본 설치에는 들어 있지 않은 **라이브러리 파일**을 넣어 두는 곳이에요.

| 파일 | 쓰는 챕터 |
| --- | --- |
| `kotlinx-coroutines-core-jvm-1.9.0.jar` | 35, 36장 (코루틴) |

교재 폴더를 받으면 이 파일도 함께 들어 있어요. 따로 내려받을 필요가 없어요.
웹사이트의 **코드 실행** 탭과 채점은 따로 할 일이 없어요. 받아서 켜는 내 PC 실행기 안에 이 파일이 함께 들어 있어요. (터미널에서 `npm run runner`로 켰다면 이 폴더의 파일을 써요.)
터미널에서 직접 실행할 때는 명령에 이 파일을 알려 줘야 해요. 명령은 [35장](../chapters/ch35_coroutine_basics/explanation.md) 맨 앞의 **⚙️ 실행 준비**에 있어요.

## 출처와 라이선스

이 라이브러리는 이 교재의 일부가 아니라 JetBrains가 만든 것이고, 교재의 라이선스(CC BY-NC 4.0)가 아니라 **Apache License 2.0**을 따라요.

- 출처: JetBrains의 [kotlinx.coroutines](https://github.com/Kotlin/kotlinx.coroutines) 1.9.0 (Maven Central 원본 그대로, 고치지 않았어요)
- 라이선스 전문: [kotlinx-coroutines-LICENSE.txt](kotlinx-coroutines-LICENSE.txt) ([Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0))
- 저작권 고지: [kotlinx-coroutines-NOTICE.txt](kotlinx-coroutines-NOTICE.txt)

두 텍스트 파일은 kotlinx.coroutines 저장소의 1.9.0 버전에서 그대로 가져왔어요. 라이브러리를 함께 나눠 줄 때 같이 두어야 하는 파일이라 지우지 마세요.

## 파일이 없어졌다면

아래 주소를 브라우저 주소창에 붙여 넣으면 파일이 내려받아져요. 보통 **다운로드** 폴더에 저장되니, 이 `libs` 폴더로 옮겨 주세요.
파일 이름은 바꾸지 마세요. 35·36장의 실행 명령이 이 이름을 그대로 써요.

```
https://repo1.maven.org/maven2/org/jetbrains/kotlinx/kotlinx-coroutines-core-jvm/1.9.0/kotlinx-coroutines-core-jvm-1.9.0.jar
```
