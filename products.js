// 2026 진행 과제 상세 팝업: 요약 · 사양 · 블록도 · 적용 분야
(function () {
  var css = '' +
    '#prodDialog{font-family:"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:#161B22;line-height:1.6;word-break:keep-all;border:0;padding:0;width:min(980px,94vw);max-width:94vw;max-height:92vh;overflow:auto;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '#prodDialog::backdrop{background:rgba(10,14,20,.75)}' +
    '#prodDialog *{box-sizing:border-box}' +
    '.pd-top{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:#FFFFFF;border-bottom:1px solid #E3E6EA}' +
    '.pd-top b{font-size:15px}' +
    '.pd-x{font:inherit;font-size:24px;line-height:1;border:0;background:transparent;cursor:pointer;color:#4A525C;padding:4px 8px}' +
    '.pd-body{padding:clamp(20px,4vw,40px);display:flex;flex-direction:column;gap:34px}' +
    '.pd-hero{display:grid;grid-template-columns:1.3fr 1fr;gap:28px;align-items:center}' +
    '.pd-badge{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.04em;color:#C41E25;border:1px solid #C41E25;border-radius:4px;padding:2px 8px}' +
    '.pd-hero h2{margin:10px 0 6px;font-size:clamp(24px,3vw,32px);line-height:1.3}' +
    '.pd-lead{margin:0;font-size:16px;color:#4A525C}' +
    '.pd-pts{margin:16px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:8px 20px}' +
    '.pd-pts li{font-size:15px;padding-left:16px;position:relative}' +
    '.pd-pts li::before{content:"";position:absolute;left:0;top:.7em;width:6px;height:6px;border-radius:50%;background:#C41E25}' +
    '.pd-side{display:grid;gap:10px}' +
    '.pd-side figure{margin:0;background:#F3F5F7;border-radius:10px;padding:10px;text-align:center}' +
    '.pd-side img{max-width:100%;max-height:190px;display:block;margin:0 auto;border-radius:6px}' +
    '.pd-side figcaption{font-size:12px;color:#6B7480;margin-top:6px}' +
    '.pd-pair{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.pd-stack{display:grid;gap:8px;background:#F3F5F7;border-radius:10px;padding:14px}' +
    '.pd-stack .pd-blk{text-align:left}' +
    '.pd-stack p{margin:0 0 2px;font-size:13px;font-weight:700;color:#2F4F86}' +
    '.pd-sec h3{margin:0 0 12px;font-size:18px;display:flex;align-items:baseline;gap:10px}' +
    '.pd-sec h3 span{font-size:11px;font-weight:600;color:#6B7480;letter-spacing:.08em}' +
    '.pd-sec table{width:100%;border-collapse:collapse;font-size:15px}' +
    '.pd-sec th,.pd-sec td{padding:10px 12px;border-bottom:1px solid #E3E6EA;text-align:left}' +
    '.pd-sec thead th{background:#F3F5F7;font-size:14px;color:#4A525C}' +
    '.pd-sec tbody th{width:22%;font-weight:600}' +
    '.pd-flow{display:flex;align-items:center;gap:8px;background:#F3F5F7;border-radius:12px;padding:18px;overflow-x:auto}' +
    '.pd-flow+.pd-flow{margin-top:8px}' +
    '.pd-blk{flex:1 1 0;min-width:110px;background:#FFFFFF;border:1px solid #D3D9E0;border-radius:8px;padding:10px;text-align:center;font-size:14px;font-weight:700}' +
    '.pd-blk small{display:block;font-weight:400;color:#6B7480;font-size:12px;margin-top:2px}' +
    '.pd-blk.core{background:#E4EBF6;border:2px solid #2F4F86}' +
    '.pd-col{flex:1 1 0;display:grid;gap:8px;min-width:120px}' +
    '.pd-arr{flex:none;color:#8A96A3;font-size:12px;text-align:center;white-space:nowrap}' +
    '.pd-note{margin:10px 0 0;font-size:14px;color:#4A525C}' +
    '.pd-apps{display:flex;flex-wrap:wrap;gap:8px}' +
    '.pd-apps span{font-size:14px;background:#F3F5F7;border-radius:999px;padding:6px 14px}' +
    '.pd-foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:center;padding-top:14px;border-top:1px solid #E3E6EA}' +
    '.pd-foot small{color:#6B7480;font-size:12px;flex:1 1 320px}' +
    '.pd-btns{display:flex;gap:8px;flex-wrap:wrap}' +
    '.pd-btn{font:inherit;display:inline-flex;align-items:center;height:42px;padding:0 18px;border-radius:6px;background:#121C28;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:14px;border:1px solid #121C28;cursor:pointer}' +
    '.pd-btn.o{background:#FFFFFF;color:#161B22;border-color:#C9D0D8}' +
    '.pd-slide img{width:100%;height:auto;display:block;border:1px solid #E3E6EA;border-radius:8px}' +
    '@media (max-width:760px){.pd-hero{grid-template-columns:1fr}.pd-pts{grid-template-columns:1fr}.pd-flow{flex-direction:column;align-items:stretch}.pd-arr{transform:rotate(90deg)}.pd-blk,.pd-col{min-width:0}}';

  function blk(t, s, core) { return '<div class="pd-blk' + (core ? ' core' : '') + '">' + t + (s ? '<small>' + s + '</small>' : '') + '</div>'; }
  function arr(t) { return '<div class="pd-arr">' + t + '</div>'; }
  function flow(items) { return '<div class="pd-flow">' + items.join('') + '</div>'; }

  var P = {
    lidar: {
      title: '3D ToF LiDAR', badge: '시제품 · 2026 진행 과제',
      lead: '센서 헤드와 처리부를 분리한 2보드 구조의 솔리드스테이트 라이다 플랫폼',
      pts: ['SPAD 센서 기반 dToF 방식', '원시 데이터 → 거리·포인트클라우드 실시간 변환', '단일 SoC로 제어 + 신호처리 통합', 'Gigabit Ethernet (M12) · TCP/IP 출력', 'MIPI CSI-2 센서 인터페이스', 'Linux BSP · A/B 이중화 안전 업데이트'],
      side: '<figure><img src="images/rnd/lidar-board.webp" alt="LiDAR 센서 보드와 변환 보드"><figcaption>센서 / 변환 보드</figcaption></figure>' +
            '<figure><img src="images/rnd/lidar-pc.webp" alt="PC 뷰어에 표시된 포인트클라우드"><figcaption>PC 뷰어 포인트클라우드</figcaption></figure>',
      cols: ['구분', '센서 헤드', '변환 보드'],
      rows: [['핵심 구성', 'VCSEL · SPAD', '차량용 SoC 1개'], ['담당 기능', '송신 · 수신', '제어 · 신호처리'], ['인터페이스', 'MIPI CSI-2 · SPI', 'GbE (M12)'], ['출력 데이터', '원시 데이터', '거리 · 포인트클라우드'], ['SW 플랫폼', '–', 'BSP · A/B 업데이트']],
      diagram: flow([blk('측정 대상', '물체'), arr('① 펄스 ←<br>② 반사광 →'),
        '<div class="pd-col">' + blk('송신부 TX', 'VCSEL · 레이저 구동회로') + blk('수신부 RX', 'SPAD 센서 (dToF)') + '</div>',
        arr('③ MIPI·SPI'), blk('AP (/MCU)', '레이저 제어 · 센서 설정<br>신호처리 라이브러리<br>Linux BSP · A/B 업데이트', true),
        arr('④ 결과 →'), blk('이더넷 스위치', 'TCP/IP · M12'), arr('⑤ GbE →'), blk('PC 뷰어', '', true)]),
      apps: ['AGV / AMR', '사족보행 로봇', '국방 · 보안'],
      foot: 'SPAD: Single-Photon Avalanche Diode · VCSEL: Vertical-Cavity Surface-Emitting Laser · dToF: direct Time-of-Flight · BSP: Board Support Package',
      slide: 'images/rnd/lidar.webp'
    },
    camera: {
      title: 'High-end Camera Module', badge: '방산 적용 · 2026 진행 과제',
      lead: '8MP 이미지 센서와 Novatek SoC를 42×42mm 보드 하나에 통합한 고해상도 IP 카메라 모듈 (MI-IP8511 / MI-IP8915)',
      pts: ['8MP(4K) 1/2.8" Sony IMX415 이미지 센서', 'Novatek NT98528 / NT98529 SoC', 'MFZ(전동 줌 · 초점) 렌즈 제어', 'SD Card 저장 · Audio 지원', 'Ethernet 기반 IP 영상 스트리밍', '방산용 납품 · 국가정보원 보안인증'],
      side: '<figure><div class="pd-pair"><img src="images/rnd/cam-pcb1.webp" alt="카메라 모듈 PCBA 앞면"><img src="images/rnd/cam-pcb2.webp" alt="카메라 모듈 PCBA 뒷면"></div><figcaption>모듈 PCBA</figcaption></figure>',
      cols: ['구분', 'MI-IP8511', 'MI-IP8915'],
      rows: [['해상도', '8MP (4K)', '8MP (4K)'], ['이미지 센서', 'IMX415 (1/2.8")', 'IMX415 (1/2.8")'], ['SoC', 'NT98528', 'NT98529'], ['보드 크기', '42 × 42mm', '42 × 42mm'], ['주요 기능', 'MFZ · SD · Audio', 'MFZ · SD · Audio']],
      diagram: flow([blk('MFZ 렌즈', '전동 줌 · 초점 제어'), arr('→'), blk('이미지 센서', 'Sony IMX415 · 8MP(4K)'), arr('→'),
        blk('Novatek SoC', 'NT98528 / NT98529<br>ISP · 영상 압축', true), arr('→'), blk('카메라 모듈 (42×42mm)', 'Ethernet 영상 출력 · SD · Audio')]) +
        flow([blk('모듈 + 렌즈 공급', '두리넥스'), arr('→'), blk('하우징 통합', '방수 · 방진 (고객사 제작)'), arr('→'), blk('방산 장비 탑재', '국가정보원 보안인증', true)]) +
        '<p class="pd-note">두리넥스는 납품처별 사양 변경 개발과 기술지원을 맡고, 로봇 · 드론 적용과 AI 탑재 옵션으로 확장합니다.</p>',
      apps: ['방산 헬기 (보안인증 완료)', '드론', '사족보행 로봇', '국방 · 보안'],
      foot: 'MFZ: Motorized Focus Zoom · ISP: Image Signal Processor · 보안인증: 2026.11 완료',
      slide: 'images/rnd/camera.webp'
    },
    report: {
      title: '성적서 자동 생성 SW', badge: '적용 · 2026 진행 과제',
      lead: '시험 장비 출력 데이터로 고객사 양식 그대로 Word 성적서를 만드는 EMC · 신뢰성 시험 성적서 자동화 프로그램',
      pts: ['폴더 · 파일명 규칙 기반 데이터 자동 수집', '고객사 성적서 양식(Word) 그대로 생성', '측정표 · 그래프 · 사진 자동 배치', 'EMC 시험 14개 항목 적용 (4개 유형)', '기준 대비 Pass/Fail 자동 판정', '신뢰성 시험 확장 (고온 · 저온, 진동 등)'],
      side: '<div class="pd-stack"><p>SW 구성</p>' + blk('화면 (UI)', '폴더 선택 · 생성 · 검토') + blk('규칙 엔진', '파일 매핑 · 기준 판정') + blk('문서 생성', 'Word 양식 · 표 · 사진 삽입') + '</div>',
      cols: ['구분', 'EMC (적용)', '신뢰성 (확장)'],
      rows: [['대상 시험', 'BCI · RE · CE 등', '고온 · 저온 · 진동 등'], ['입력 데이터', 'xls · png · txt · jpg', '챔버 로그 · 측정값'], ['판정', '기준 대비 자동', '기준 대비 자동'], ['작성 시간', '1분', 'PoC 후 확정'], ['운영 환경', 'Windows PC', 'Windows PC']],
      diagram: flow([blk('시험 장비', 'EMC · 신뢰성 시험 장비 출력'), arr('→'), blk('데이터 폴더', '시험 항목별 폴더 · 파일 규칙'), arr('→'),
        blk('성적서 자동 생성 SW', '수집 · 배치 · 판정', true), arr('→'), blk('Word 성적서', '고객사 양식 그대로'), arr('→'), blk('담당자 검토', '결과 확인 · 평가자 서술', true)]) +
        '<p class="pd-note">성적서 양식과 판정 기준(고객사 템플릿 · ES 사양 기준값)을 SW에 등록해 두면, 시험이 끝난 뒤 데이터 폴더를 저장하고 프로그램을 실행하는 것만으로 성적서가 만들어집니다. 담당자는 결과 검토와 평가자 서술만 작성합니다.</p>',
      apps: ['KOLAS 인증 EMC 시험소 (레퍼런스)', '신뢰성 시험실'],
      foot: 'KOLAS: 한국인정기구 · BCI: Bulk Current Injection · RE: Radiated Emission · CE: Conducted Emission · ES: Engineering Standard · 레퍼런스 고객명 비공개',
      slide: 'images/rnd/report.webp'
    }
  };

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var d = document.createElement('dialog'); d.id = 'prodDialog'; d.setAttribute('aria-labelledby', 'pdTitle');
  document.body.appendChild(d);

  function render(p) {
    var t = '<thead><tr>' + p.cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
      p.rows.map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody>';
    return '<div class="pd-top"><b>' + p.title + '</b><button type="button" class="pd-x" aria-label="닫기">×</button></div>' +
      '<div class="pd-body">' +
      '<section class="pd-hero"><div><span class="pd-badge">' + p.badge + '</span><h2 id="pdTitle">' + p.title + '</h2><p class="pd-lead">' + p.lead + '</p>' +
      '<ul class="pd-pts">' + p.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="pd-side">' + p.side + '</div></section>' +
      '<section class="pd-sec"><h3>주요 사양 <span>KEY SPECIFICATIONS</span></h3><table>' + t + '</table></section>' +
      '<section class="pd-sec"><h3>시스템 블록도 <span>SYSTEM BLOCK DIAGRAM</span></h3>' + p.diagram + '</section>' +
      '<section class="pd-sec"><h3>적용 분야 <span>APPLICATION</span></h3><div class="pd-apps">' + p.apps.map(function (a) { return '<span>' + a + '</span>'; }).join('') + '</div></section>' +
      '<div class="pd-foot"><small>' + p.foot + '</small><div class="pd-btns"><button type="button" class="pd-btn o" data-slide="' + p.slide + '">회사소개서 원본 보기</button><a class="pd-btn" href="mailto:kskim@dureenex.co.kr">기술 협력 문의</a></div></div>' +
      '</div>';
  }

  function open(key) {
    var p = P[key]; if (!p) return;
    d.innerHTML = render(p);
    d.querySelector('.pd-x').addEventListener('click', function () { d.close(); });
    d.querySelector('[data-slide]').addEventListener('click', function (e) {
      var body = d.querySelector('.pd-body');
      body.innerHTML = '<div class="pd-slide"><img src="' + e.currentTarget.getAttribute('data-slide') + '" alt="' + p.title + ' 회사소개서 페이지"></div>' +
        '<div class="pd-btns"><button type="button" class="pd-btn o" id="pdBack">← 상세로 돌아가기</button></div>';
      d.querySelector('#pdBack').addEventListener('click', function () { open(key); });
      d.scrollTop = 0;
    });
    if (!d.open) d.showModal();
    d.scrollTop = 0;
  }

  d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  document.querySelectorAll('[data-product]').forEach(function (b) {
    b.addEventListener('click', function () { open(b.getAttribute('data-product')); });
  });
})();
