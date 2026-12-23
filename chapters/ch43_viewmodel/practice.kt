// ==========================================================
// Chapter 43. ViewModel — 따라 쓰기 & 연습
//
// 먼저 같은 폴더의 explanation.md 를 읽고 오세요.
//
// [준비] ⚠️ 이 장은 라이브러리를 하나 추가해야 해요. (explanation.md 0번)
//   build.gradle.kts (Module :app) 의 dependencies { } 안에
//   implementation("androidx.lifecycle:lifecycle-viewmodel-compose:2.9.0")
//   한 줄을 넣고 Sync Now 를 누르세요.
//
// [사용법] MainActivity.kt 내용을 전부 지우고 이 파일 내용을 붙여 넣으세요. (37장 참고)
//   "따라 쓰기"는 // 뒤의 예제를 보고 바로 아래 빈 줄에 직접 입력하세요. (// 는 빼고!)
//   실행 후 숫자를 올리고 에뮬레이터를 회전(⟳)시켜 보세요.
//
// ※ 맨 위 package 줄은 내 프로젝트의 Package name 과 같아야 해요.
// ==========================================================

package com.example.kotlinpractice

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.random.Random


// ※ 앱의 시작점이에요.
//   verticalScroll 은 화면을 가로로 돌렸을 때 아래 내용이 잘리지 않게 스크롤을 넣어 줘요. (40장)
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

                        // ----- [따라 쓰기 6] 화면에 놓기 -----
                        // RememberCounter()
                        // CounterScreen()
                        // HorizontalDivider()
                        // WeatherScreen()


                        // ----- [따라 쓰기 9] 장바구니와 검색 화면 놓기 -----
                        // HorizontalDivider()
                        // CartScreen()
                        // HorizontalDivider()
                        // SearchScreen()


                        // ===== 연습 문제: 만든 화면을 여기서 호출해 보세요 =====


                    }
                }
            }
        }
    }
}


// ----- [따라 쓰기 1] 비교용: remember 카운터 (회전하면 0이 돼요) -----
// @Composable
// fun RememberCounter() {
//     var count by remember { mutableStateOf(0) }
//
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("remember 카운터: $count", fontSize = 24.sp)
//         Button(onClick = { count++ }) { Text("+1") }
//     }
// }


// ----- [따라 쓰기 2] ViewModel 만들기 -----
// class CounterViewModel : ViewModel() {
//     var count by mutableStateOf(0)
//         private set
//
//     fun increase() {
//         count++
//     }
//
//     fun reset() {
//         count = 0
//     }
// }


// ----- [따라 쓰기 3] 화면에서 ViewModel 쓰기 (회전해도 그대로!) -----
// @Composable
// fun CounterScreen(viewModel: CounterViewModel = viewModel()) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Text("ViewModel 카운터: ${viewModel.count}", fontSize = 24.sp)
//         Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
//             Button(onClick = { viewModel.increase() }) { Text("+1") }
//             OutlinedButton(onClick = { viewModel.reset() }) { Text("초기화") }
//         }
//     }
// }


// ----- [따라 쓰기 4] 화면 상태(sealed class)와 viewModelScope -----
// sealed class UiState {
//     object Idle : UiState()
//     object Loading : UiState()
//     data class Success(val message: String) : UiState()
//     data class Error(val reason: String) : UiState()
// }
//
// class WeatherViewModel : ViewModel() {
//     var uiState by mutableStateOf<UiState>(UiState.Idle)
//         private set
//
//     fun load() {
//         uiState = UiState.Loading
//         viewModelScope.launch {
//             delay(2000)
//             uiState = if (Random.nextBoolean()) {
//                 UiState.Success("오늘은 맑음, 23도")
//             } else {
//                 UiState.Error("인터넷 연결을 확인해 주세요")
//             }
//         }
//     }
// }


// ----- [따라 쓰기 5] 상태마다 다르게 보여 주기 -----
// @Composable
// fun WeatherScreen(viewModel: WeatherViewModel = viewModel()) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Button(
//             onClick = { viewModel.load() },
//             enabled = viewModel.uiState != UiState.Loading
//         ) {
//             Text("날씨 불러오기")
//         }
//         when (val state = viewModel.uiState) {
//             UiState.Idle -> Text("버튼을 눌러 주세요.")
//             UiState.Loading -> CircularProgressIndicator()
//             is UiState.Success -> Text(state.message, fontSize = 22.sp)
//             is UiState.Error -> Text(state.reason, color = Color.Red)
//         }
//     }
// }


// ----- [따라 쓰기 7] 읽기 전용 리스트와 get() 으로 계산한 값 -----
// data class CartLine(val name: String, val price: Int)
//
// class CartViewModel : ViewModel() {
//     private val _lines = mutableStateListOf<CartLine>()
//     val lines: List<CartLine>
//         get() = _lines
//
//     val total: Int
//         get() = _lines.sumOf { it.price }
//
//     val isEmpty: Boolean
//         get() = _lines.isEmpty()
//
//     fun add(name: String, price: Int) {
//         _lines.add(CartLine(name, price))
//     }
//
//     fun clear() {
//         _lines.clear()
//     }
// }
//
// @Composable
// fun CartScreen(viewModel: CartViewModel = viewModel()) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
//             Button(onClick = { viewModel.add("김밥", 3000) }) { Text("김밥") }
//             Button(onClick = { viewModel.add("라면", 4000) }) { Text("라면") }
//             OutlinedButton(onClick = { viewModel.clear() }) { Text("비우기") }
//         }
//         if (viewModel.isEmpty) {
//             Text("장바구니가 비었어요.", color = Color.Gray)
//         } else {
//             viewModel.lines.forEach { line ->
//                 Text("${line.name} ${line.price}원")
//             }
//             Text("합계: ${viewModel.total}원", fontSize = 20.sp)
//         }
//     }
// }


// ----- [따라 쓰기 8] Job 으로 앞의 작업 취소하기 -----
// class SearchViewModel : ViewModel() {
//     var result by mutableStateOf("")
//         private set
//     private var searchJob: Job? = null
//
//     fun search(query: String) {
//         searchJob?.cancel()
//         result = "'$query' 찾는 중..."
//         searchJob = viewModelScope.launch {
//             delay(query.length * 1000L)
//             result = "'$query' 검색 결과 3건"
//         }
//     }
// }
//
// @Composable
// fun SearchScreen(viewModel: SearchViewModel = viewModel()) {
//     Column(modifier = Modifier.padding(16.dp)) {
//         Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
//             Button(onClick = { viewModel.search("코틀린") }) { Text("코틀린") }
//             Button(onClick = { viewModel.search("자바") }) { Text("자바") }
//         }
//         Text(viewModel.result, fontSize = 20.sp)
//     }
// }


// ==================== 연습 문제: 클래스와 Composable 만드는 곳 ====================

// [연습 1] A팀, B팀 점수를 가진 ScoreViewModel 과 점수판 화면 ScoreBoard() 를 만드세요.
//          "A팀 +1", "B팀 +1", "초기화" 버튼이 있고, 점수는 private set 으로 지켜요.


// [연습 2] 입력 중인 글자(input)와 저장된 메모 목록(memos)을 가진 MemoViewModel 과
//          MemoScreen() 을 만들어 보세요. 쓰다가 화면을 돌려도 글자가 남아야 해요.
//          힌트: val memos = mutableStateListOf<String>()


// [연습 3] "시작"을 누르면 10초부터 1초마다 줄어드는 TimerViewModel 과 TimerScreen() 을 만들어 보세요.
//          0이 되면 "끝!" 을 보여 주고, 도는 중에는 시작 버튼을 꺼 두세요.
//          힌트: viewModelScope.launch { while (seconds > 0) { delay(1000); seconds-- } }


// [연습 4] (도전) 아이디/비밀번호를 받아 1.5초 뒤 결과를 보여 주는 로그인 흉내 화면을 만들어 보세요.
//          상태는 sealed class LoginState (Idle, Loading, Success, Failure) 로 나타내요.
//          정답 계정: 아이디 kotlin / 비밀번호 1234


// [연습 5] private val _visits 와 읽기 전용 val visits: List<String> get() = _visits 를 가진 HistoryViewModel 을 만들고,
//          "홈", "검색", "설정" 버튼을 누를 때마다 기록을 남겨 "홈 → 검색 → 설정" 처럼 보여 주는 HistoryScreen() 을 만들어 보세요.


// [연습 6] correct, wrong 상태와 get() 으로 계산하는 total, accuracy(정답률 %) 를 가진 QuizViewModel 을 만들고,
//          "맞힘", "틀림" 버튼과 "정답률: 67%" 를 보여 주는 QuizStatsScreen() 을 만들어 보세요. (0문제일 때 나누기 조심!)


// [연습 7] (도전) 1초마다 seconds 가 1씩 오르는 StopwatchViewModel 을 만들고 "시작", "정지", "초기화" 버튼을 붙여 보세요.
//          힌트: private var timerJob: Job? = null 에 launch 결과를 저장하고, 정지할 때 timerJob?.cancel()
