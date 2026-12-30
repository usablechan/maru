const icons = {
  spark:'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1v6m-3-3h6',
  down:'M12 4v15m-6-6 6 6 6-6', arrow:'M5 19 18 6M6 6h12v12',
  panel:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM9 4v16M6 8v.1M6 11v.1',
  split:'M9 4H3v16h6m6-16h6v16h-6M12 2v20',
  left:'m15 5-7 7 7 7', right:'m9 5 7 7-7 7',
  reload:'M20 10a8 8 0 1 0-1 6M20 4v6h-6',
  plus:'M12 4v16M4 12h16', search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  house:'M2 11 12 3l10 8M5 9v11h5v-6h4v6h5V9',
  bag:'M3 7h18v13H3ZM9 7V4h6v3M3 12q9 4 18 0',
  folder:'M2 5h8l2 2h10v12H2Z', calendar:'M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18',
  pointer:'M4 3l16 9-7 1 4 7-3 1-4-7-4 5Z', book:'M5 3h14v18H5ZM9 3v18m3-13h4',
  map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15'
}
function icon(key) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[key]+'"/></svg>'
}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
const $ = id=>document.getElementById(id)
const profiles = [
  {
    plans:['folder','여행 계획','금요일 · 강릉으로 출발','토요일 · 바다 산책','일요일 · 서울로 돌아오기'],
    calendar:['calendar','주말 일정','오전 9시 · 자전거 타기','오후 2시 · 전시회'],
    read:['book','나중에 읽기','도시에서 만나는 작은 숲','계절마다 다른 커피의 맛'],
    map:['map','강릉 지도','안목해변 · 산책로','경포호 · 자전거 코스'],
    mail:['','개인 메일','기차표 예매가 완료됐어요','이번 주에 만나는 전시'],
    video:['','동영상 목록','강원도 바닷길 따라 걷기','조용한 오후의 재즈'],
    notes:['','여행 노트','카메라 충전하기','필름 두 통 챙기기']
  },{
    plans:['folder','프로젝트','홈페이지 시안 검토','새 기능 소개 글 작성'],
    calendar:['calendar','팀 캘린더','오전 10시 · 주간 회의','오후 3시 · 디자인 리뷰'],
    read:['book','회의록','첫 화면 문구 확정','모바일 시안 공유'],
    map:['bag','팀 자료실','브랜드 가이드','제품 사진 모음'],
    mail:['','업무 메일','디자인 팀 · 새 시안 공유','기획 팀 · 회의 일정'],
    video:['','발표 영상','분기별 제품 소식','팀 세미나 다시 보기'],
    notes:['','업무 노트','피드백 정리하기','다음 주 일정 잡기']
  }
]
let active=0
const selected=['home','plans']
function render(){
  const data=profiles[active], key=selected[active]
  data.ai=['spark','Maru AI · 예시',...(active?
    ['회의록과 팀 일정을 정리해 줘.','오전 10시 회의 전까지 첫 화면 문구를 확정하세요.','오후 3시 리뷰에는 모바일 시안을 준비하세요.']:
    ['여행 계획과 지도를 보고 동선을 짜 줘.','금요일에 강릉에 도착하면 안목해변을 걸어보세요.','토요일 아침에는 경포호에서 자전거를 타세요.'])]
  const row=id=>'<button class="row" data-page="'+id+'">'+icon(data[id][0])+data[id][1]+'</button>'
  $('pins').innerHTML=row('plans')+row('calendar')
  $('tabs').innerHTML='<button class="row" data-page="home"><img src="maru.png" alt="">새 탭</button>'+row('read')+row('map')
  document.querySelectorAll('[data-profile]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.profile)===active))
  document.querySelectorAll('.ai,#tabs button,#pins button,.fav button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.page===key))
  $('location').textContent=key==='home'?'검색 또는 URL 입력':data[key][1]
  if(key==='home'){
    const now=new Date()
    $('screen').innerHTML='<div class="preview"><div class="time">'+now.toTimeString().slice(0,5)+'</div><div class="date">'+now.toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'})+'</div><div class="search">'+icon('search')+'검색 또는 URL 입력 <kbd>⌘ T</kbd></div></div>'
  } else {
    $('screen').innerHTML='<div class="preview note"><h3>'+data[key][1]+'</h3>'+data[key].slice(2).map(v=>'<p>'+v+'</p>').join('')+'</div>'
  }
}
document.querySelector('aside').addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button)return
  const {profile,page}=button.dataset
  if(profile!==undefined)active=Number(profile)
  else selected[active]=page
  render()
  if (!button.isConnected) {
    document.querySelector('#demo [data-page="'+page+'"][aria-pressed="true"]')?.focus({preventScroll:true})
  }
})
render()

$('try').addEventListener('click',()=>{
  selected[active]='ai'
  render()
  document.querySelector('.ai').focus({preventScroll:true})
  $('demo').scrollIntoView({block:'center'})
})
const examples=[
  ['세 숙소 중 해변까지 걸어서 10분 안에 갈 수 있는 곳을 가격순으로 정리해 줘.', '파도 스테이 · 1박 9만 원 · 도보 8분','바다 호텔 · 1박 12만 원 · 도보 3분','솔숲 하우스는 도보 20분이라 제외했어요.'],
  ['회의록, 일정표, 기획안에서 이번 주에 할 일만 날짜순으로 뽑아 줘.', '수요일 · 첫 화면 문구 확정','목요일 · 모바일 시안 공유','금요일 · 디자인 리뷰와 피드백 정리']
]
function example(index){
  const [prompt,...lines]=examples[index]
  $('result').replaceChildren(...[prompt,...lines].map(text=>{
    const p=document.createElement('p')
    p.textContent=text
    return p
  }))
  document.querySelectorAll('[data-example]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.example)===index))
}
document.querySelectorAll('[data-example]').forEach(el=>el.addEventListener('click',()=>example(Number(el.dataset.example))))
example(0)
