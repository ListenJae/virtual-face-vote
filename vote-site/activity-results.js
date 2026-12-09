// 2026-12-09에 받은 결과 사진 5장의 내용을 전사했습니다.
// 추가 결과가 오면 identityBallots, favoriteVotes, evidencePhotos에 한 건씩 더합니다.
// guesses의 키는 실제 영상 주인, 값은 투표자가 선택한 사람입니다.
window.activityResults = {
  identityBallots: [
    { voter: '노여송', guesses: {
      '01_noyeosong':'01_noyeosong', '02_hwangyunho':'05_kimheesoo',
      '03_hwangyeji':'04_leseungjae', '04_leseungjae':'02_hwangyunho',
      '05_kimheesoo':'03_hwangyeji'
    }},
    { voter: '이승재', guesses: {
      '01_noyeosong':'01_noyeosong', '02_hwangyunho':'02_hwangyunho',
      '03_hwangyeji':'03_hwangyeji', '04_leseungjae':'04_leseungjae',
      '05_kimheesoo':'05_kimheesoo'
    }},
    { voter: '황윤호', guesses: {
      '01_noyeosong':'05_kimheesoo', '02_hwangyunho':'01_noyeosong',
      '03_hwangyeji':'02_hwangyunho', '04_leseungjae':'03_hwangyeji',
      '05_kimheesoo':'04_leseungjae'
    }},
    { voter: '김희수', guesses: {
      '01_noyeosong':'01_noyeosong', '02_hwangyunho':'05_kimheesoo',
      '03_hwangyeji':'02_hwangyunho', '04_leseungjae':'03_hwangyeji',
      '05_kimheesoo':'02_hwangyunho'
    }},
    { voter: '황예지', guesses: {
      '01_noyeosong':'02_hwangyunho', '02_hwangyunho':'04_leseungjae',
      '03_hwangyeji':'05_kimheesoo', '04_leseungjae':'03_hwangyeji',
      '05_kimheesoo':'01_noyeosong'
    }}
  ],
  favoriteVotes: [
    '01_noyeosong', '01_noyeosong', '03_hwangyeji',
    '05_kimheesoo', '03_hwangyeji'
  ],
  evidencePhotos: [
    { src: 'result-media/yeosong_result.png', caption: '노여송 결과' },
    { src: 'result-media/seungjae_result.png', caption: '이승재 결과' },
    { src: 'result-media/yunho_result.png', caption: '황윤호 결과' },
    { src: 'result-media/heesoo_result.png', caption: '김희수 결과' },
    { src: 'result-media/yeji_result.png', caption: '황예지 결과' }
  ]
};
