// 카카오맵 관련 변수
let map = null;
let markers = [];
let currentUser = null;

// 한국의 주요 도시 좌표 데이터 (위도, 경도)
const cityCoordinates = {
    // 광역시
    '서울': { lat: 37.5665, lng: 126.9780 },
    '부산': { lat: 35.1796, lng: 129.0756 },
    '대구': { lat: 35.8714, lng: 128.6014 },
    '인천': { lat: 37.4563, lng: 126.7052 },
    '광주': { lat: 35.1595, lng: 126.8526 },
    '대전': { lat: 36.3504, lng: 127.3845 },
    '울산': { lat: 35.5384, lng: 129.3114 },
    '세종': { lat: 36.4800, lng: 127.2890 },
    
    // 경기도
    '수원': { lat: 37.2636, lng: 127.0286 },
    '성남': { lat: 37.4201, lng: 127.1268 },
    '평택': { lat: 36.9909, lng: 127.0856 },
    '안양': { lat: 37.3943, lng: 126.9568 },
    '부천': { lat: 37.5034, lng: 126.7660 },
    '의정부': { lat: 37.7381, lng: 127.0477 },
    '용인': { lat: 37.2411, lng: 127.1776 },
    '안산': { lat: 37.3228, lng: 126.8319 },
    '고양': { lat: 37.6584, lng: 126.8320 },
    '화성': { lat: 37.1995, lng: 126.8319 },
    
    // 강원도
    '춘천': { lat: 37.8813, lng: 127.7298 },
    '원주': { lat: 37.3422, lng: 127.9202 },
    '강릉': { lat: 37.7519, lng: 128.8761 },
    '동해': { lat: 37.5236, lng: 129.1142 },
    '속초': { lat: 38.2070, lng: 128.5918 },
    '삼척': { lat: 37.4499, lng: 129.1652 },
    '태백': { lat: 37.1641, lng: 128.9856 },
    '홍천': { lat: 37.6979, lng: 128.0033 },
    '횡성': { lat: 37.4918, lng: 127.9852 },
    '영월': { lat: 37.1836, lng: 128.4615 },
    '평창': { lat: 37.3707, lng: 128.3897 },
    '정선': { lat: 37.3807, lng: 128.6609 },
    
    // 충청북도
    '청주': { lat: 36.6424, lng: 127.4890 },
    '충주': { lat: 36.9910, lng: 127.9262 },
    '제천': { lat: 37.1326, lng: 128.1913 },
    '보은': { lat: 36.4896, lng: 127.7295 },
    '옥천': { lat: 36.3062, lng: 127.5719 },
    '영동': { lat: 36.1750, lng: 127.7763 },
    '진천': { lat: 36.8556, lng: 127.4437 },
    '괴산': { lat: 36.8151, lng: 127.7897 },
    '음성': { lat: 36.9344, lng: 127.6903 },
    '단양': { lat: 36.9849, lng: 128.3655 },
    '증평': { lat: 36.7848, lng: 127.5819 },
    
    // 충청남도
    '천안': { lat: 36.8151, lng: 127.1139 },
    '공주': { lat: 36.4464, lng: 127.1198 },
    '보령': { lat: 36.3332, lng: 126.6127 },
    '아산': { lat: 36.7848, lng: 127.0042 },
    '서산': { lat: 36.7848, lng: 126.4503 },
    '논산': { lat: 36.1873, lng: 127.0988 },
    '계룡': { lat: 36.2749, lng: 127.2489 },
    '당진': { lat: 36.8933, lng: 126.6283 },
    '금산': { lat: 36.1084, lng: 127.4883 },
    '부여': { lat: 36.2756, lng: 126.9100 },
    '서천': { lat: 36.0803, lng: 126.6919 },
    '청양': { lat: 36.4592, lng: 126.8025 },
    '홍성': { lat: 36.6012, lng: 126.6608 },
    '예산': { lat: 36.6806, lng: 126.8450 },
    '태안': { lat: 36.7450, lng: 126.2978 },
    
    // 전라북도
    '전주': { lat: 35.8242, lng: 127.1480 },
    '군산': { lat: 35.9674, lng: 126.7369 },
    '익산': { lat: 35.9483, lng: 126.9576 },
    '정읍': { lat: 35.5669, lng: 126.8560 },
    '남원': { lat: 35.4164, lng: 127.3902 },
    '김제': { lat: 35.8034, lng: 126.8808 },
    '완주': { lat: 35.9014, lng: 127.1453 },
    '진안': { lat: 35.7914, lng: 127.4253 },
    '무주': { lat: 35.8967, lng: 127.6608 },
    '장수': { lat: 35.6474, lng: 127.5203 },
    '임실': { lat: 35.6125, lng: 127.2792 },
    '순창': { lat: 35.3744, lng: 127.1375 },
    '고창': { lat: 35.4358, lng: 126.7021 },
    '부안': { lat: 35.7314, lng: 126.7331 },
    
    // 전라남도
    '목포': { lat: 34.8119, lng: 126.3922 },
    '여수': { lat: 34.7604, lng: 127.6622 },
    '순천': { lat: 34.9506, lng: 127.4872 },
    '나주': { lat: 35.0161, lng: 126.7108 },
    '광양': { lat: 34.9403, lng: 127.6956 },
    '담양': { lat: 35.3214, lng: 126.9883 },
    '곡성': { lat: 35.2819, lng: 127.2919 },
    '구례': { lat: 35.2025, lng: 127.4628 },
    '고흥': { lat: 34.6125, lng: 127.2847 },
    '보성': { lat: 34.7719, lng: 127.0806 },
    '화순': { lat: 35.0594, lng: 127.0081 },
    '장흥': { lat: 34.6819, lng: 126.9069 },
    '강진': { lat: 34.6419, lng: 126.7672 },
    '해남': { lat: 34.5719, lng: 126.5981 },
    '영암': { lat: 34.8006, lng: 126.6969 },
    '무안': { lat: 34.9906, lng: 126.4819 },
    '함평': { lat: 35.0619, lng: 126.5203 },
    '영광': { lat: 35.2772, lng: 126.5125 },
    '장성': { lat: 35.3019, lng: 126.7847 },
    '완도': { lat: 34.3119, lng: 126.7556 },
    '진도': { lat: 34.4819, lng: 126.2631 },
    '신안': { lat: 34.7897, lng: 126.0981 },
    
    // 경상북도
    '포항': { lat: 36.0190, lng: 129.3435 },
    '경주': { lat: 35.8562, lng: 129.2247 },
    '김천': { lat: 36.1219, lng: 128.1197 },
    '안동': { lat: 36.5684, lng: 128.7295 },
    '구미': { lat: 36.1136, lng: 128.3360 },
    '영주': { lat: 36.8056, lng: 128.6231 },
    '영천': { lat: 35.9731, lng: 128.9381 },
    '상주': { lat: 36.4106, lng: 128.1592 },
    '문경': { lat: 36.5869, lng: 128.1869 },
    '경산': { lat: 35.8256, lng: 128.7419 },
    '군위': { lat: 36.2425, lng: 128.5725 },
    '의성': { lat: 36.3528, lng: 128.6972 },
    '청송': { lat: 36.4356, lng: 129.0572 },
    '영양': { lat: 36.6631, lng: 129.1125 },
    '영덕': { lat: 36.4156, lng: 129.3656 },
    '청도': { lat: 35.6472, lng: 128.7331 },
    '고령': { lat: 35.7269, lng: 128.2625 },
    '성주': { lat: 35.9206, lng: 128.2881 },
    '칠곡': { lat: 35.9956, lng: 128.4019 },
    '예천': { lat: 36.6581, lng: 128.4569 },
    '봉화': { lat: 36.8931, lng: 128.7325 },
    '울진': { lat: 36.9931, lng: 129.4019 },
    '울릉': { lat: 37.4844, lng: 130.9019 },
    
    // 경상남도
    '창원': { lat: 35.2281, lng: 128.6811 },
    '진주': { lat: 35.1806, lng: 128.0947 },
    '통영': { lat: 34.8542, lng: 128.4331 },
    '사천': { lat: 35.0031, lng: 128.0647 },
    '김해': { lat: 35.2342, lng: 128.8811 },
    '밀양': { lat: 35.4931, lng: 128.7481 },
    '거제': { lat: 34.8806, lng: 128.6219 },
    '양산': { lat: 35.3381, lng: 129.0331 },
    '의령': { lat: 35.3219, lng: 128.2619 },
    '함안': { lat: 35.2725, lng: 128.4069 },
    '창녕': { lat: 35.5406, lng: 128.4919 },
    '고성': { lat: 35.0806, lng: 128.3231 },
    '남해': { lat: 34.8375, lng: 127.8756 },
    '하동': { lat: 35.0672, lng: 127.7519 },
    '산청': { lat: 35.4131, lng: 127.8731 },
    '함양': { lat: 35.5206, lng: 127.7256 },
    '거창': { lat: 35.6869, lng: 127.9097 },
    '합천': { lat: 35.5669, lng: 128.1656 },
    
    // 제주특별자치도
    '제주': { lat: 33.4996, lng: 126.5312 },
    '서귀포': { lat: 33.2541, lng: 126.5603 }
};

// 한국의 도시 데이터 (도별로 분류)
const koreanCities = {
    '서울특별시': ['서울'],
    '부산광역시': ['부산'],
    '대구광역시': ['대구'],
    '인천광역시': ['인천'],
    '광주광역시': ['광주'],
    '대전광역시': ['대전'],
    '울산광역시': ['울산'],
    '세종특별자치시': ['세종'],
    '경기도': ['수원', '성남', '의정부', '안양', '부천', '광명', '평택', '과천', '오산', '시흥', '군포', '의왕', '하남', '용인', '파주', '이천', '안성', '김포', '화성', '광주', '여주', '양평', '동두천', '안산', '고양', '의정부', '남양주', '구리', '포천', '연천', '가평'],
    '강원도': ['춘천', '원주', '강릉', '동해', '태백', '속초', '삼척', '홍천', '횡성', '영월', '평창', '정선', '철원', '화천', '양구', '인제', '고성', '양양'],
    '충청북도': ['청주', '충주', '제천', '보은', '옥천', '영동', '진천', '괴산', '음성', '단양', '증평'],
    '충청남도': ['천안', '공주', '보령', '아산', '서산', '논산', '계룡', '당진', '금산', '부여', '서천', '청양', '홍성', '예산', '태안'],
    '전라북도': ['전주', '군산', '익산', '정읍', '남원', '김제', '완주', '진안', '무주', '장수', '임실', '순창', '고창', '부안'],
    '전라남도': ['목포', '여수', '순천', '나주', '광양', '담양', '곡성', '구례', '고흥', '보성', '화순', '장흥', '강진', '해남', '영암', '무안', '함평', '영광', '장성', '완도', '진도', '신안'],
    '경상북도': ['포항', '경주', '김천', '안동', '구미', '영주', '영천', '상주', '문경', '경산', '군위', '의성', '청송', '영양', '영덕', '청도', '고령', '성주', '칠곡', '예천', '봉화', '울진', '울릉'],
    '경상남도': ['창원', '진주', '통영', '사천', '김해', '밀양', '거제', '양산', '의령', '함안', '창녕', '고성', '남해', '하동', '산청', '함양', '거창', '합천'],
    '제주특별자치도': ['제주', '서귀포']
};

// 도시를 도로 매핑하는 객체
const cityToProvince = {};
Object.keys(koreanCities).forEach(province => {
    koreanCities[province].forEach(city => {
        cityToProvince[city] = province;
    });
});

// 로컬 스토리지에서 데이터 로드 (호환성을 위해 유지)
function loadTravelData() {
    console.log('📂 여행 데이터 로드 시작...');
    
    // localStorage에서 직접 로드
    const data = localStorage.getItem('travelData');
    const parsedData = data ? JSON.parse(data) : [];
    console.log('💾 localStorage 데이터:', parsedData);
    
    // window.travelData도 업데이트
    window.travelData = parsedData;
    console.log('🔄 window.travelData 업데이트:', window.travelData);
    
    return parsedData;
}

// 로컬 스토리지에 데이터 저장
function saveTravelData(data) {
    localStorage.setItem('travelData', JSON.stringify(data));
}

// 도시 선택 옵션 생성

// 사진을 Base64로 변환하는 함수
function convertToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
    });
}

// 통계 테스트 함수
function testStatsUpdate() {
    console.log('🧪 통계 테스트 시작...');
    
    // DOM 요소 직접 확인
    const totalCitiesElement = document.getElementById('total-cities');
    const visitedProvincesElement = document.getElementById('visited-provinces');
    
    console.log('🔍 DOM 요소 확인:');
    console.log('total-cities 요소:', totalCitiesElement);
    console.log('visited-provinces 요소:', visitedProvincesElement);
    
    if (totalCitiesElement) {
        totalCitiesElement.textContent = '999';
        console.log('✅ total-cities를 999로 변경');
    }
    
    if (visitedProvincesElement) {
        visitedProvincesElement.textContent = '888';
        console.log('✅ visited-provinces를 888로 변경');
    }
    
    // 1초 후 원래 값으로 복원
    setTimeout(() => {
        updateStats();
    }, 1000);
}

// 데이터 확인 함수
function checkData() {
    console.log('🔍 데이터 확인 시작...');
    
    // localStorage 확인
    const localStorageData = localStorage.getItem('travelData');
    console.log('💾 localStorage 원본:', localStorageData);
    
    const parsedData = localStorageData ? JSON.parse(localStorageData) : [];
    console.log('📊 파싱된 데이터:', parsedData);
    
    // window.travelData 확인
    console.log('🪟 window.travelData:', window.travelData);
    
    // loadTravelData 함수 테스트
    const loadedData = loadTravelData();
    console.log('📂 loadTravelData 결과:', loadedData);
    
    return loadedData;
}

// 여행지 추가

// 통계 업데이트
function updateStats() {
    console.log('📊 통계 업데이트 시작...');
    
    // DOM 요소 확인
    const totalCitiesElement = document.getElementById('total-cities');
    const visitedProvincesElement = document.getElementById('visited-provinces');
    
    console.log('🔍 DOM 요소 확인:');
    console.log('total-cities 요소:', totalCitiesElement);
    console.log('visited-provinces 요소:', visitedProvincesElement);
    
    if (!totalCitiesElement) {
        console.error('❌ total-cities 요소를 찾을 수 없습니다!');
        return;
    }
    
    if (!visitedProvincesElement) {
        console.error('❌ visited-provinces 요소를 찾을 수 없습니다!');
        return;
    }
    
    const travelData = loadTravelData();
    const totalCities = travelData.length;
    const visitedProvinces = new Set(travelData.map(travel => travel.province)).size;
    
    console.log('📈 통계 데이터:', { totalCities, visitedProvinces, travelData });
    
    // 강제로 텍스트 변경
    totalCitiesElement.textContent = totalCities;
    visitedProvincesElement.textContent = visitedProvinces;
    
    console.log('✅ 총 방문 도시 업데이트:', totalCities);
    console.log('✅ 방문한 도 업데이트:', visitedProvinces);
    
    // 변경 확인
    console.log('🔍 변경 후 확인:');
    console.log('total-cities 텍스트:', totalCitiesElement.textContent);
    console.log('visited-provinces 텍스트:', visitedProvincesElement.textContent);
}

// 도별 정복율 계산 및 표시
function updateProvinceProgress() {
    console.log('🏛️ 도별 정복율 업데이트 시작...');
    const travelData = loadTravelData();
    const progressContainer = document.getElementById('province-progress');
    
    if (!progressContainer) {
        console.error('❌ province-progress 요소를 찾을 수 없습니다!');
        return;
    }
    
    // 도별 방문 도시 수 계산
    const provinceStats = {};
    Object.keys(koreanCities).forEach(province => {
        const visitedCities = travelData.filter(travel => travel.province === province);
        const totalCities = koreanCities[province].length;
        const percentage = Math.round((visitedCities.length / totalCities) * 100);
        
        provinceStats[province] = {
            visited: visitedCities.length,
            total: totalCities,
            percentage: percentage,
            cities: visitedCities.map(travel => travel.city)
        };
    });
    
    // 진행률 표시
    progressContainer.innerHTML = '';
    Object.keys(provinceStats).forEach(province => {
        const stats = provinceStats[province];
        if (stats.visited > 0) { // 방문한 도가 있는 경우만 표시
            const provinceItem = document.createElement('div');
            provinceItem.className = 'province-item';
            provinceItem.innerHTML = `
                <div class="province-name">${province}</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${stats.percentage}%"></div>
                </div>
                <div class="progress-text">${stats.visited}/${stats.total} 도시 방문 (${stats.percentage}%)</div>
            `;
            progressContainer.appendChild(provinceItem);
        }
    });
    
    if (progressContainer.children.length === 0) {
        progressContainer.innerHTML = '<div class="empty-state">아직 방문한 도가 없습니다. 첫 여행을 시작해보세요! 🚀</div>';
    }
}

// 방문한 여행지 목록 표시

// 추천 여행지 생성
function updateRecommendations() {
    console.log('💡 추천 여행지 업데이트 시작...');
    const travelData = loadTravelData();
    const visitedCities = new Set(travelData.map(travel => travel.city));
    const recommendationsContainer = document.getElementById('recommendations');
    
    if (!recommendationsContainer) {
        console.error('❌ recommendations 요소를 찾을 수 없습니다!');
        return;
    }
    
    // 방문하지 않은 도시들 중에서 추천
    const allCities = [];
    Object.entries(koreanCities).forEach(([province, cities]) => {
        cities.forEach(city => {
            if (!visitedCities.has(city)) {
                allCities.push({ city, province });
            }
        });
    });
    
    // 랜덤하게 6개 추천
    const shuffled = allCities.sort(() => 0.5 - Math.random());
    const recommendations = shuffled.slice(0, 6);
    
    if (recommendations.length === 0) {
        recommendationsContainer.innerHTML = '<div class="empty-state">모든 도시를 방문하셨네요! 🎉 완벽한 여행가이시군요!</div>';
        return;
    }
    
    recommendationsContainer.innerHTML = '';
    recommendations.forEach(rec => {
        const recItem = document.createElement('div');
        recItem.className = 'recommendation-item';
        recItem.innerHTML = `
            <div class="recommendation-city">${rec.city}</div>
            <div class="recommendation-province">${rec.province}</div>
        `;
        recommendationsContainer.appendChild(recItem);
    });
}

// 카카오맵 초기화 (최종 버전)
function initKakaoMap() {
    console.log('🗺️ 카카오맵 초기화 시작...');
    
    // API 로드 상태 확인
    if (window.kakaoMapReady && typeof kakao !== 'undefined' && kakao.maps) {
        console.log('✅ 카카오맵 API 준비 완료, 지도 생성 시작...');
        createKakaoMap();
        return;
    }
    
    console.log('⏳ 카카오맵 API 로드 대기 중...');
    console.log('window.kakaoMapReady:', window.kakaoMapReady);
    console.log('kakao:', typeof kakao);
    
    // 2초 후 재시도
    setTimeout(() => {
        console.log('🔄 카카오맵 API 재시도...');
        if (window.kakaoMapReady && typeof kakao !== 'undefined' && kakao.maps) {
            console.log('✅ 카카오맵 API 로드 완료, 지도 생성 시작...');
            createKakaoMap();
        } else {
            console.error('❌ 카카오맵 API 로드 실패');
            console.log('🔍 디버깅 정보:');
            console.log('- window.kakaoMapReady:', window.kakaoMapReady);
            console.log('- typeof kakao:', typeof kakao);
            console.log('- kakao.maps:', typeof kakao?.maps);
            console.log('- 현재 URL:', window.location.href);
            
            // 강제로 API 재로드 시도
            console.log('🔄 강제 API 재로드 시도...');
            const script = document.createElement('script');
            script.src = 'https://dapi.kakao.com/v2/maps/sdk.js?appkey=4dd5bf94d86581a54efd15880316f7e9&libraries=services';
            script.onload = () => {
                console.log('✅ 강제 API 로드 성공!');
                window.kakaoMapReady = true;
                createKakaoMap();
            };
            script.onerror = () => {
                console.error('❌ 강제 API 로드도 실패!');
                // 지도 대신 메시지 표시
                const mapContainer = document.getElementById('kakao-map');
                if (mapContainer) {
                    mapContainer.innerHTML = `
                        <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f8fafc; border-radius: 10px; color: #4a5568;">
                            <div style="text-align: center;">
                                <div style="font-size: 48px; margin-bottom: 10px;">🗺️</div>
                                <div style="font-size: 18px; font-weight: 600; margin-bottom: 5px;">지도를 불러올 수 없습니다</div>
                                <div style="font-size: 14px;">카카오맵 API 로드 실패</div>
                                <div style="font-size: 12px; margin-top: 10px; color: #718096;">
                                    API 키 또는 도메인 설정을 확인해주세요
                                </div>
                            </div>
                        </div>
                    `;
                }
            };
            document.head.appendChild(script);
        }
    }, 2000);
}

// 실제 지도 생성 함수
function createKakaoMap() {
    console.log('🗺️ 지도 생성 시작...');
    
    const container = document.getElementById('kakao-map');
    if (!container) {
        console.error('❌ 지도 컨테이너를 찾을 수 없습니다!');
        return;
    }
    
    const options = {
        center: new kakao.maps.LatLng(36.0, 127.8), // 한국 중심
        level: 13 // 지도 확대 레벨 (도시 단위로 보이는 레벨)
    };
    
    try {
        map = new kakao.maps.Map(container, options);
        console.log('✅ 지도 생성 완료');
        
        // 도시 마커 추가
        addCityMarkers();
        console.log('✅ 도시 마커 추가 완료');
        
    } catch (error) {
        console.error('❌ 지도 생성 실패:', error);
        // 지도 대신 메시지 표시
        container.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f8fafc; border-radius: 10px; color: #4a5568;">
                <div style="text-align: center;">
                    <div style="font-size: 48px; margin-bottom: 10px;">🗺️</div>
                    <div style="font-size: 18px; font-weight: 600; margin-bottom: 5px;">지도를 불러올 수 없습니다</div>
                    <div style="font-size: 14px;">페이지를 새로고침해주세요</div>
                </div>
            </div>
        `;
    }
}

// 커스텀 마커 이미지 생성 (방문 횟수에 따라)
function createMarkerImage(visitCount) {
    const imageSize = new kakao.maps.Size(30, 30);
    const imageOption = { offset: new kakao.maps.Point(15, 15) };
    
    let svg;
    
    if (visitCount === 0) {
        // 한번도 안간 곳: 작고 연한 회색 동그라미
        svg = `
            <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="1" dy="1" stdDeviation="0.5" flood-color="rgba(0,0,0,0.2)"/>
                    </filter>
                </defs>
                <circle cx="15" cy="15" r="8" 
                        fill="#cbd5e1" 
                        stroke="white" 
                        stroke-width="1.5"
                        filter="url(#shadow)"/>
            </svg>
        `;
    } else if (visitCount === 1) {
        // 한번 간 곳: 노랑색 별
        svg = `
            <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="1" dy="1" stdDeviation="1" flood-color="rgba(0,0,0,0.3)"/>
                    </filter>
                </defs>
                <path d="M15 2L18.09 10.26L27 10.26L20.45 15.74L22.18 24.74L15 20.26L7.82 24.74L9.55 15.74L3 10.26L11.91 10.26L15 2Z" 
                      fill="#fbbf24" 
                      stroke="white" 
                      stroke-width="1.5"
                      filter="url(#shadow)"/>
            </svg>
        `;
    } else {
        // 두번 이상 간 곳: 빨강색 별
        svg = `
            <svg width="30" height="30" viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                        <feDropShadow dx="1" dy="1" stdDeviation="1" flood-color="rgba(0,0,0,0.3)"/>
                    </filter>
                </defs>
                <path d="M15 2L18.09 10.26L27 10.26L20.45 15.74L22.18 24.74L15 20.26L7.82 24.74L9.55 15.74L3 10.26L11.91 10.26L15 2Z" 
                      fill="#ef4444" 
                      stroke="white" 
                      stroke-width="1.5"
                      filter="url(#shadow)"/>
            </svg>
        `;
    }
    
    const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);
    
    return new kakao.maps.MarkerImage(url, imageSize, imageOption);
}

// 도시 마커 추가
function addCityMarkers() {
    console.log('📍 도시 마커 생성 시작...');
    // 기존 마커 제거
    markers.forEach(marker => marker.setMap(null));
    markers = [];
    
    const travelData = loadTravelData();
    console.log('📊 여행 데이터:', travelData);
    
    // 도시별 방문 횟수 계산
    const visitCounts = {};
    travelData.forEach(travel => {
        if (visitCounts[travel.city]) {
            visitCounts[travel.city]++;
        } else {
            visitCounts[travel.city] = 1;
        }
    });
    console.log('📈 도시별 방문 횟수:', visitCounts);
    
    Object.keys(cityCoordinates).forEach(cityName => {
        const coords = cityCoordinates[cityName];
        const position = new kakao.maps.LatLng(coords.lat, coords.lng);
        const visitCount = visitCounts[cityName] || 0; // 방문 횟수 (기본값 0)
        
        if (cityName === '당진') {
            console.log('🏙️ 당진 마커 생성:', { visitCount, coords });
        }
        
        // 마커 이미지 생성 (방문 횟수에 따라 모양과 색상 변경)
        const markerImage = createMarkerImage(visitCount);
        
        // 마커 생성
        const marker = new kakao.maps.Marker({
            position: position,
            image: markerImage,
            title: cityName
        });
        
        // 마커를 지도에 표시
        marker.setMap(map);
        
        // 마커 클릭 이벤트
        kakao.maps.event.addListener(marker, 'click', function() {
            console.log('🗺️ 도시 클릭됨:', cityName);
            showCityModal(cityName);
        });
        
        markers.push(marker);
    });
}

// 지도 업데이트 (방문한 도시 색상 변경)
function updateMap() {
    console.log('🗺️ 지도 마커 업데이트 시작...');
    // 마커를 다시 생성하여 색상 업데이트
    addCityMarkers();
    console.log('✅ 지도 마커 업데이트 완료');
}

// 도별 클릭 시 모달 표시
function showProvinceModal(provinceName) {
    const modal = document.getElementById('city-modal');
    const modalTitle = document.getElementById('modal-city-name');
    const citySelect = document.getElementById('city-select');
    
    modalTitle.textContent = provinceName;
    // 해당 도의 첫 번째 도시를 기본값으로 설정
    const cities = koreanCities[provinceName];
    if (cities && cities.length > 0) {
        citySelect.value = cities[0];
    }
    modal.classList.add('show');
}

// 도시 클릭 시 우측 패널 표시
function showCityModal(cityName) {
    console.log('🏙️ 도시 패널 열기:', cityName);
    
    // 우측 패널 열기
    const cityPanel = document.getElementById('city-panel');
    const panelCityName = document.getElementById('panel-city-name');
    const overlay = document.getElementById('city-panel-overlay');
    
    if (!cityPanel) {
        console.error('❌ city-panel 요소를 찾을 수 없습니다!');
        return;
    }
    
    if (!panelCityName) {
        console.error('❌ panel-city-name 요소를 찾을 수 없습니다!');
        return;
    }
    
    panelCityName.textContent = cityName;
    cityPanel.classList.add('show');
    if (overlay) {
        overlay.classList.add('show');
    }
    
    // 해당 도시의 여행 기록 표시
    updateCityTravelList(cityName);
    
    console.log('✅ 도시 패널 열림:', cityName);
}

// 우측 패널 닫기
function closeCityPanel() {
    const cityPanel = document.getElementById('city-panel');
    const overlay = document.getElementById('city-panel-overlay');
    
    if (cityPanel) {
        cityPanel.classList.remove('show');
    }
    if (overlay) {
        overlay.classList.remove('show');
    }
}

// 해당 도시의 여행 기록 표시
function updateCityTravelList(cityName) {
    const travelData = loadTravelData();
    const cityTravels = travelData.filter(travel => travel.city === cityName);
    const cityTravelList = document.getElementById('city-travel-list');
    
    if (!cityTravelList) {
        console.error('❌ city-travel-list 요소를 찾을 수 없습니다!');
        return;
    }
    
    if (cityTravels.length === 0) {
        cityTravelList.innerHTML = `
            <div class="empty-city-travels">
                <p>아직 ${cityName}에 대한 여행 기록이 없습니다.</p>
                <p>위의 '여행지 추가하기' 버튼을 클릭하여 첫 여행을 기록해보세요! ✈️</p>
            </div>
        `;
        return;
    }
    
    // 날짜순으로 정렬 (최신순)
    cityTravels.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    cityTravelList.innerHTML = '';
    cityTravels.forEach(travel => {
        const travelItem = document.createElement('div');
        travelItem.className = 'city-travel-item';
        
        let photosHTML = '';
        if (travel.photos && travel.photos.length > 0) {
            photosHTML = `
                <div class="city-travel-photos">
                    ${travel.photos.map(photo => 
                        `<img src="${photo}" alt="여행 사진" class="city-travel-photo" onclick="openPhotoModal('${photo}')">`
                    ).join('')}
                </div>
            `;
        }
        
        travelItem.innerHTML = `
            <div class="city-travel-date">${travel.date}</div>
            ${travel.notes ? `<div class="city-travel-notes">${travel.notes}</div>` : ''}
            ${photosHTML}
        `;
        cityTravelList.appendChild(travelItem);
    });
}

// 모달 닫기
function hideCityModal() {
    const modal = document.getElementById('city-modal');
    modal.classList.remove('show');
}

// 전체 UI 업데이트
function updateUI() {
    console.log('🔄 updateUI 함수 시작...');
    updateStats();
    updateProvinceProgress();
    updateRecommendations();
    updateMap();
    console.log('✅ updateUI 함수 완료');
}

// 모달을 통한 여행지 추가
async function addTravelFromModal() {
    const cityName = document.getElementById('modal-city-name').textContent;
    const visitDate = document.getElementById('modal-visit-date').value;
    const travelNotes = document.getElementById('modal-travel-notes').value;
    const travelPhotos = document.getElementById('modal-travel-photos');
    
    console.log('🏙️ 여행지 추가 시작:', cityName);
    console.log('📅 방문 날짜:', visitDate);
    console.log('📝 메모:', travelNotes);
    console.log('📸 사진 개수:', travelPhotos.files.length);
    
    if (!visitDate) {
        alert('방문 날짜를 입력해주세요!');
        return;
    }
    
    // 사진 처리
    let photos = [];
    if (travelPhotos.files.length > 0) {
        try {
            for (let i = 0; i < travelPhotos.files.length; i++) {
                const base64 = await convertToBase64(travelPhotos.files[i]);
                photos.push(base64);
            }
        } catch (error) {
            alert('사진 처리 중 오류가 발생했습니다.');
            return;
        }
    }
    
    const travelData = loadTravelData();
    const newTravel = {
        id: Date.now(),
        city: cityName,
        province: cityToProvince[cityName],
        date: visitDate,
        notes: travelNotes,
        photos: photos
    };
    
    // 중복 체크
    const isDuplicate = travelData.some(travel => 
        travel.city === newTravel.city && travel.date === newTravel.date
    );
    
    if (isDuplicate) {
        alert('이미 같은 날짜에 방문한 도시입니다!');
        return;
    }
    
    // 데이터 저장 (로컬 스토리지 우선 사용)
    console.log('💾 로컬 스토리지에 저장 중...');
    
    // 기존 데이터 로드
    const existingData = JSON.parse(localStorage.getItem('travelData') || '[]');
    console.log('📂 기존 데이터:', existingData);
    
    // 새 데이터 추가
    existingData.push(newTravel);
    console.log('➕ 새 데이터 추가 후:', existingData);
    
    // 로컬 스토리지에 저장
    localStorage.setItem('travelData', JSON.stringify(existingData));
    console.log('💾 localStorage 저장 완료');
    
    // 저장 확인
    const savedData = JSON.parse(localStorage.getItem('travelData') || '[]');
    console.log('🔍 저장 확인:', savedData);
    
    // window.travelData 업데이트
    window.travelData = savedData;
    console.log('🔄 window.travelData 업데이트:', window.travelData);
    
    alert('여행지가 성공적으로 추가되었습니다! 🎉');
    
    // Firebase에도 저장 시도 (백그라운드, 오류 무시)
    if (currentUser) {
        setTimeout(async () => {
            try {
                console.log('🔥 Firebase에도 저장 시도...');
                await saveTravelToFirebase(newTravel);
                console.log('✅ Firebase 저장 완료');
            } catch (error) {
                console.error('❌ Firebase 저장 실패 (무시됨):', error);
                // Firebase 실패해도 로컬 저장은 성공했으므로 계속 진행
            }
        }, 100);
    }
    
    // 모달 초기화 및 닫기
    document.getElementById('modal-visit-date').value = '';
    document.getElementById('modal-travel-notes').value = '';
    travelPhotos.value = '';
    hideCityModal();
    
    // UI 업데이트
    console.log('🔄 UI 업데이트 시작...');
    updateUI();
    console.log('✅ UI 업데이트 완료');
    
    // 강제 새로고침 (지연)
    setTimeout(() => {
        console.log('🔄 강제 UI 새로고침...');
        // 데이터 다시 로드
        const freshData = loadTravelData();
        console.log('🔄 새로 로드된 데이터:', freshData);
        updateUI();
    }, 500);
    
    // 추가 강제 새로고침
    setTimeout(() => {
        console.log('🔄 추가 강제 UI 새로고침...');
        updateUI();
    }, 1000);
    
    // 우측 패널이 열려있다면 해당 도시의 여행 기록 업데이트
    const cityPanel = document.getElementById('city-panel');
    if (cityPanel && cityPanel.classList.contains('show')) {
        const panelCityName = document.getElementById('panel-city-name').textContent;
        console.log('🔄 우측 패널 업데이트:', panelCityName);
        updateCityTravelList(panelCityName);
    }
}

// Firebase 오류 무시 설정
window.addEventListener('error', function(e) {
    if (e.message && e.message.includes('firestore')) {
        console.log('🔥 Firebase 오류 무시됨:', e.message);
        e.preventDefault();
        return false;
    }
});

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM 로드 완료');
    
    // 오늘 날짜를 기본값으로 설정
    const today = new Date().toISOString().split('T')[0];
    const modalVisitDateElement = document.getElementById('modal-visit-date');
    
    if (modalVisitDateElement) {
        modalVisitDateElement.value = today;
    }
    
    // 카카오맵 초기화 (페이지 로드 후)
    console.log('페이지 로드 완료, 카카오맵 초기화 시도...');
    
    // 즉시 카카오맵 초기화 시도
    console.log('카카오맵 초기화 시작...');
    initKakaoMap();
    
    // 3초 후 재시도
    setTimeout(() => {
        console.log('카카오맵 재시도...');
        initKakaoMap();
    }, 3000);
    
    // 이벤트 리스너 등록
    document.getElementById('modal-add-travel-btn').addEventListener('click', addTravelFromModal);
    
    // 우측 패널의 '여행지 추가하기' 버튼 이벤트 리스너
    document.getElementById('add-travel-to-city').addEventListener('click', function() {
        const panelCityName = document.getElementById('panel-city-name').textContent;
        if (panelCityName && panelCityName !== '도시 선택') {
            // 기존 모달 열기
            const modal = document.getElementById('city-modal');
            const modalTitle = document.getElementById('modal-city-name');
            modalTitle.textContent = panelCityName;
            modal.classList.add('show');
        }
    });
    
    // 인증 관련 이벤트 리스너
    console.log('이벤트 리스너 등록 시작...');
    
    const loginBtn = document.getElementById('login-btn');
    console.log('로그인 버튼 찾음:', loginBtn);
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            console.log('로그인 버튼 클릭됨!');
            loginWithEmail();
        });
        console.log('로그인 버튼 이벤트 리스너 등록 완료');
    } else {
        console.error('로그인 버튼을 찾을 수 없습니다!');
    }
    
    document.getElementById('register-btn').addEventListener('click', openRegisterModal);
    document.getElementById('google-login-btn').addEventListener('click', loginWithGoogle);
    document.getElementById('logout-btn').addEventListener('click', logout);
    
    // 회원가입 폼 이벤트 리스너
    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        registerWithEmail();
    });
    
    // 모달 닫기 이벤트
    document.getElementById('city-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            hideCityModal();
        }
    });
    
    // 엔터키로도 추가 가능
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && (e.target.id === 'city-select' || e.target.id === 'visit-date' || e.target.id === 'travel-notes')) {
            addTravel();
        }
        if (e.key === 'Enter' && (e.target.id === 'modal-visit-date' || e.target.id === 'modal-travel-notes')) {
            addTravelFromModal();
        }
    });
    
    // ESC 키로 모달 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideCityModal();
            closePhotoModal();
            closeRegisterModal();
        }
    });
    
    // 사진 모달 닫기 이벤트
    document.getElementById('photo-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closePhotoModal();
        }
    });
    
    // 회원가입 모달 닫기 이벤트
    document.getElementById('register-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeRegisterModal();
        }
    });
    
    // Firebase 인증 상태 리스너 설정
    setupAuthStateListener();
    
    // 초기 UI 업데이트
    updateUI();
});

// 사진 모달 열기
function openPhotoModal(photoSrc) {
    const modal = document.getElementById('photo-modal');
    const modalPhoto = document.getElementById('modal-photo');
    modalPhoto.src = photoSrc;
    modal.style.display = 'block';
}

// 사진 모달 닫기
function closePhotoModal() {
    document.getElementById('photo-modal').style.display = 'none';
}

// 회원가입 모달 열기
function openRegisterModal() {
    document.getElementById('register-modal').style.display = 'block';
}

// 회원가입 모달 닫기
function closeRegisterModal() {
    document.getElementById('register-modal').style.display = 'none';
    // 폼 초기화
    document.getElementById('register-form').reset();
}

// Firebase 인증 관련 함수들
async function loginWithEmail() {
    console.log('로그인 함수 호출됨');
    const email = document.getElementById('email-input').value;
    const password = document.getElementById('password-input').value;
    
    console.log('입력된 이메일:', email);
    console.log('입력된 비밀번호:', password ? '***' : '없음');
    
    if (!email || !password) {
        alert('이메일과 비밀번호를 입력해주세요!');
        return;
    }
    
    try {
        console.log('Firebase 로그인 시도...');
        await window.signInWithEmailAndPassword(window.auth, email, password);
        console.log('로그인 성공');
        alert('로그인 성공! 🎉');
    } catch (error) {
        console.error('로그인 오류:', error);
        alert('로그인에 실패했습니다: ' + error.message);
    }
}

async function registerWithEmail() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const passwordConfirm = document.getElementById('register-password-confirm').value;
    
    if (!name || !email || !password || !passwordConfirm) {
        alert('모든 필드를 입력해주세요!');
        return;
    }
    
    if (name.length < 2) {
        alert('이름은 2자 이상이어야 합니다!');
        return;
    }
    
    if (password !== passwordConfirm) {
        alert('비밀번호가 일치하지 않습니다!');
        return;
    }
    
    if (password.length < 6) {
        alert('비밀번호는 6자 이상이어야 합니다!');
        return;
    }
    
    try {
        const userCredential = await window.createUserWithEmailAndPassword(window.auth, email, password);
        const user = userCredential.user;
        
        // 사용자 프로필 업데이트 (이름 추가)
        await window.updateProfile(user, {
            displayName: name
        });
        
        // Firestore에 사용자 정보 저장
        await window.addDoc(window.collection(window.db, 'users'), {
            uid: user.uid,
            name: name,
            email: email,
            createdAt: new Date()
        });
        
        alert('회원가입 성공! 🎉');
        closeRegisterModal();
    } catch (error) {
        console.error('회원가입 오류:', error);
        alert('회원가입에 실패했습니다: ' + error.message);
    }
}

async function loginWithGoogle() {
    try {
        const provider = new window.GoogleAuthProvider();
        await window.signInWithPopup(window.auth, provider);
        alert('Google 로그인 성공! 🎉');
    } catch (error) {
        console.error('Google 로그인 오류:', error);
        alert('Google 로그인에 실패했습니다: ' + error.message);
    }
}

async function logout() {
    try {
        await window.signOut(window.auth);
        alert('로그아웃되었습니다!');
    } catch (error) {
        console.error('로그아웃 오류:', error);
        alert('로그아웃에 실패했습니다: ' + error.message);
    }
}

// 인증 상태 변경 감지
function setupAuthStateListener() {
    window.onAuthStateChanged(window.auth, (user) => {
        currentUser = user;
        updateAuthUI(user);
        
        if (user) {
            // 로그인된 상태 - Firebase에서 데이터 로드
            console.log('사용자 로그인됨:', user.email);
            loadTravelDataFromFirebase();
            
            // 지도 초기화 (로그인 후)
            console.log('로그인 후 지도 초기화...');
            initKakaoMap();
        } else {
            // 로그아웃된 상태 - 로컬 스토리지에서 데이터 로드
            console.log('사용자 로그아웃됨');
            loadTravelDataFromLocal();
        }
    });
}

// 인증 UI 업데이트
function updateAuthUI(user) {
    const userInfo = document.getElementById('user-info');
    const loginForm = document.getElementById('login-form');
    const userEmail = document.getElementById('user-email');
    const mainContent = document.getElementById('main-content');
    const loginMessage = document.getElementById('login-message');
    
    if (user) {
        // 로그인된 상태
        userInfo.style.display = 'flex';
        loginForm.style.display = 'none';
        mainContent.style.display = 'block';
        loginMessage.style.display = 'none';
        
        // 사용자 이름 또는 이메일 표시
        const displayName = user.displayName || user.email.split('@')[0];
        userEmail.textContent = displayName;
    } else {
        // 로그아웃된 상태
        userInfo.style.display = 'none';
        loginForm.style.display = 'flex';
        mainContent.style.display = 'none';
        loginMessage.style.display = 'block';
    }
}

// Firebase에서 여행 데이터 로드
async function loadTravelDataFromFirebase() {
    if (!currentUser) {
        console.log('사용자가 로그인되지 않음');
        return;
    }
    
    try {
        console.log('Firebase에서 데이터 로드 시작...');
        
        const q = window.query(
            window.collection(window.db, 'travels'),
            window.where('userId', '==', currentUser.uid),
            window.orderBy('date', 'desc')
        );
        
        const querySnapshot = await window.getDocs(q);
        const travelData = [];
        
        querySnapshot.forEach((doc) => {
            travelData.push({ id: doc.id, ...doc.data() });
        });
        
        console.log('로드된 데이터:', travelData);
        
        // 전역 변수에 저장하고 UI 업데이트
        window.travelData = travelData;
        updateUI();
        
    } catch (error) {
        console.error('Firebase 데이터 로드 오류:', error);
        console.log('로컬 스토리지에서 데이터 로드 시도...');
        
        // Firebase 오류 시 로컬 스토리지에서 로드
        loadTravelDataFromLocal();
    }
}

// 로컬 스토리지에서 여행 데이터 로드
function loadTravelDataFromLocal() {
    const travelData = JSON.parse(localStorage.getItem('travelData') || '[]');
    window.travelData = travelData;
    updateUI();
}

// Firebase에 여행 데이터 저장 (Storage 없이)
async function saveTravelToFirebase(travelData) {
    if (!currentUser) {
        alert('로그인이 필요합니다!');
        return;
    }
    
    try {
        // Base64 사진을 그대로 저장 (Storage 사용 안함)
        const photoUrls = travelData.photos || [];
        
        // Firestore에 저장
        const docRef = await window.addDoc(window.collection(window.db, 'travels'), {
            userId: currentUser.uid,
            city: travelData.city,
            province: travelData.province,
            date: travelData.date,
            notes: travelData.notes,
            photos: photoUrls,
            createdAt: new Date()
        });
        
        return docRef.id;
        
    } catch (error) {
        console.error('Firebase 저장 오류:', error);
        alert('데이터 저장에 실패했습니다.');
        throw error;
    }
}

// 로컬 스토리지에 여행 데이터 저장
function saveTravelToLocal(travelData) {
    const existingData = JSON.parse(localStorage.getItem('travelData') || '[]');
    existingData.push(travelData);
    localStorage.setItem('travelData', JSON.stringify(existingData));
}
