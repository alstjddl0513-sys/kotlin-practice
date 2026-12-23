// ==========================================================
// Chapter 40. 입력받기 (TextField) — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [사용법] Android Studio 의 KotlinPractice 프로젝트에서
//   MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   입력은 ▶ Run 으로 실행한 앱에서 해 보세요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ※ import 줄들은 지우지 마세요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp


// ※ 앱의 시작점이에요. 그대로 두세요.
//   verticalScroll 은 내용이 화면보다 길어지면 위아래로 스크롤할 수 있게 해 줘요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Column(
                        modifier = Modifier
                            .padding(innerPadding)
                            .verticalScroll(rememberScrollState()),
                        verticalArrangement = Arrangement.spacedBy(16.dp)
                    ) {

                        // ----- [따라 쓰기 4] 화면에 놓기 -----
                        // NameInput()
                        // AgeCalculator()
                        // GreetingForm()


                        // ===== 연습 문제: 만든 Composable 을 여기서 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 기본 입력 칸 -----
// @Composable
// fun NameInput() {
//     var name by remember { mutableStateOf("") }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         OutlinedTextField(
//             value = name,
//             onValueChange = { name = it },
//             label = { Text("이름") }
//         )
//         Text("안녕하세요, ${name}님!")
//     }
// }


// ----- [따라 쓰기 2] 숫자 입력과 검사 -----
// @Composable
// fun AgeCalculator() {
//     var ageText by remember { mutableStateOf("") }
//     val age = ageText.toIntOrNull()
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         OutlinedTextField(
//             value = ageText,
//             onValueChange = { ageText = it },
//             label = { Text("나이") },
//             keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
//             isError = ageText.isNotEmpty() && age == null
//         )
//         if (age != null) {
//             Text("내년에는 ${age + 1}살이에요!")
//         } else if (ageText.isNotEmpty()) {
//             Text("숫자만 입력해 주세요.", color = Color.Red)
//         }
//     }
// }


// ----- [따라 쓰기 3] 입력 → 확인 버튼 → 결과 -----
// @Composable
// fun GreetingForm() {
//     var input by remember { mutableStateOf("") }
//     var savedName by remember { mutableStateOf("") }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         OutlinedTextField(
//             value = input,
//             onValueChange = { input = it },
//             label = { Text("이름을 입력하세요") },
//             singleLine = true
//         )
//         Button(
//             onClick = {
//                 savedName = input
//                 input = ""
//             },
//             enabled = input.isNotBlank()
//         ) {
//             Text("확인")
//         }
//         if (savedName.isNotEmpty()) {
//             Text("반가워요, ${savedName}님!", fontSize = 20.sp)
//         }
//     }
// }


// ----- [따라 쓰기 5] 미리보기 -----
// @Preview(showBackground = true)
// @Composable
// fun NameInputPreview() {
//     NameInput()
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] 자기소개 입력 칸 아래에 "12 / 50자" 처럼 글자 수를 보여 주는 CharCounter() 를 만드세요.
//          50자를 넘으면 글자 수를 빨간색으로 보여 줘요.


// [연습 2] 숫자 입력 칸 두 개와, 둘 다 숫자일 때 "3 + 5 = 8" 을 보여 주는 AddCalculator() 를 만들어 보세요.


// [연습 3] 키(cm)와 몸무게(kg)를 입력받고 "계산하기" 버튼을 누르면 BMI 와 판정을 보여 주는
//          BmiCalculator() 를 만들어 보세요. BMI = 몸무게 / (키(m) × 키(m))
//          힌트: 소수점 입력은 KeyboardType.Decimal, 소수 첫째 자리까지는 "%.1f".format(bmi)


// [연습 4] (도전) 비밀번호와 비밀번호 확인 칸을 만들고, 8자 이상이면서 두 값이 같을 때만
//          "가입하기" 버튼이 켜지는 PasswordCheck() 를 만들어 보세요.
//          힌트: visualTransformation = PasswordVisualTransformation() 으로 글자 가리기
