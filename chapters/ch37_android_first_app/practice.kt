// ==========================================================
// Chapter 37. Android Studio 와 첫 앱 — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [사용법] ※ 이 파일은 VS Code 가 아니라 Android Studio 에서 실행해요!
//   1. 이 파일 내용을 전부 복사해요.
//   2. Android Studio 의 KotlinPractice 프로젝트에서 MainActivity.kt 내용을 전부 지우고 붙여 넣어요.
//   3. "따라 쓰기"에서 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   4. ▶ Run 으로 실행하거나, 오른쪽 Split/Design 창에서 @Preview 로 확인해요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ※ import 줄들은 지우지 마세요. 이번 장에서 쓰는 기능들을 미리 가져와 뒀어요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.sp


// ※ 앱의 시작점이에요. 이 부분은 이미 완성돼 있으니 그대로 두세요.
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Scaffold { innerPadding ->
                    Column(modifier = Modifier.padding(innerPadding)) {

                        // ----- [따라 쓰기 4] 화면에 내 Composable 들 놓기 -----
                        // Greeting("민수")
                        // Greeting("영희")
                        // BigTitle()


                        // ===== 연습 문제: 만든 Composable 을 여기서 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 첫 Composable 함수 -----
// @Composable
// fun Greeting(name: String) {
//     Text(text = "Hello $name!")
// }


// ----- [따라 쓰기 2] Text 꾸미기 -----
// @Composable
// fun BigTitle() {
//     Text(
//         text = "큰 글자",
//         fontSize = 30.sp,
//         color = Color.Blue,
//         fontWeight = FontWeight.Bold
//     )
// }


// ----- [따라 쓰기 3] 미리보기 -----
// @Preview(showBackground = true)
// @Composable
// fun GreetingPreview() {
//     Greeting("미리보기")
// }


// ==================== 연습 문제: Composable 만드는 곳 ====================

// [연습 1] 자기소개 세 줄을 Text 로 보여 주는 Introduce() Composable 을 만들고
//          위의 setContent 안에서 호출해 보세요.


// [연습 2] 32.sp 크기, 파란색, 굵은 글씨로 "코틀린 연습장" 을 보여 주는 Title() 을 만들어 보세요.


// [연습 3] name 과 job 을 받아서 "민수 - 안드로이드 개발자" 처럼 보여 주는 ProfileLine(name, job) 을 만들고,
//          ProfileLine 을 세 번 호출하는 Team() 을 만들어 보세요.


// [연습 4] Team() 을 보여 주는 @Preview 함수 TeamPreview() 를 만들어 보세요.
