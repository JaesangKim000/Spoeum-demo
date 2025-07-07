import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useAuthStatus } from '../../utils';
import { Link } from 'react-router-dom';

const TourRegion = {
    DOMESTIC: 'DOMESTIC',
    INTERNATIONAL: 'INTERNATIONAL',
};

const Gender = {
    MALE: 'MALE',
    FEMALE: 'FEMALE',
};

export const UserSelectionContainer = ({ API_ENDPOINT, nextPath }) => {
    const currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;
    const currentDay = currentDate.getDate();

    // 2025년 7월 7일 기준이므로, isEndOfCurrentYear는 false
    const isEndOfCurrentYear = (currentMonth === 12 && currentDay === 31);
    if (isEndOfCurrentYear) {
        currentYear += 1;
    }

    // 2025년 7월 7일 기준, 6월 30일이 지났으므로 isFirstHalfPeriodOver는 true
    const isFirstHalfPeriodOver = currentMonth > 6 || (currentMonth === 6 && currentDay > 30);

    const [tourList, setTourList] = useState([]); // 모든 투어 목록
    const [selectedTourIds, setSelectedTourIds] = useState([]); // 선택된 투어 ID 목록 (이전과 동일)
    const [selectedGender, setSelectedGender] = useState(null); // 사용자 성별 (API로 가져옴)

    // UserSelectionContainer 자체의 계약 유형 및 기간 선택 상태
    const [selectedContractType, setSelectedContractType] = useState(null);
    const [selectedPeriodTypes, setSelectedPeriodTypes] = useState([]);

    // 인증 상태 및 사용자 정보 가져오기
    const [auth, onChangeAuthStatus] = useAuthStatus();

    // 플레이어 타입 가져오기 (성별 설정)
    const sendPlayerType = async () => {
        try {
            const response = await axios.get(`${API_ENDPOINT}/users/player/email`, {
                params: {
                    userId: auth.user?.id
                }
            });
            console.log(response);
            if (response.data.playerType === "KLPGA") {
                setSelectedGender(Gender.FEMALE);
            } else {
                setSelectedGender(Gender.MALE);
            }
        } catch (error) {
            console.error("플레이어 타입 가져오기 실패:", error);
        }
    };

    const getPlayerSelectedTour = async() => {
        try {
            const response = await axios.get(`${API_ENDPOINT}/users/selectedTour`, {
                params: {
                    userId: auth.user?.id
                }
            })
            return response.data.userSelectedTour
            setSelectedTourIds(response.data.userSelectedTour)
        } catch {
            console.error("선택목록을 가져오는 중 오류가 발생하였습니다.");
        }
    } 

    // 전체 대회 목록 가져오기
    const getTourList = async () => {
        try {
            const response = await axios.get(`${API_ENDPOINT}/admin/db-manage/tours`);
            setTourList(response.data); // 투어 목록 설정
        } catch (error) {
            console.error("대회 목록을 가져오는 중 오류 발생:", error);
        }
    };

    // 컴포넌트 마운트 시 플레이어 타입 및 투어 목록 가져오기
    useEffect(() => {
        if (auth.user && auth.user.id) { // auth.user가 존재하고 id가 있을 때만 호출
            sendPlayerType();
            setSelectedTourIds(getPlayerSelectedTour());
            console.log(getPlayerSelectedTour());
        }
        if (API_ENDPOINT) { // API_ENDPOINT가 유효할 때만 호출
            getTourList();
        }
    }, [API_ENDPOINT, auth.user?.id]); // 의존성 배열에 API_ENDPOINT와 auth.user?.id 추가

    // 사용자 성별에 따라 필터링된 투어 목록
    const filteredTourList = useMemo(() => {
        return tourList.filter(tour => {
            const tourYear = new Date(tour.startedAt).getFullYear();
            // 현재 년도와 투어 시작 년도가 같아야 함
            if (tourYear !== currentYear) return false;

            let isGenderMatch = false; // 성별 매치 여부
            if (selectedGender === Gender.MALE) {
                // 남성 대회의 경우 (국내 'KPGA' 타입 또는 해외 남성 카테고리)
                const maleCategories = ['KPGA', 'ASIAN', 'DP', 'JGTO', 'PGA', 'KORNFERRY'];
                // tour.type이 'KPGA'이거나 tour.TourCategory가 남성 카테고리 중 하나인지 확인
                isGenderMatch = tour.type === 'KPGA' || maleCategories.includes(tour.TourCategory);
            } else if (selectedGender === Gender.FEMALE) {
                // 여성 대회의 경우 (국내 'KLPGA' 타입 또는 해외 여성 카테고리)
                const femaleCategories = ['KLPGA', 'LPGA', 'JLPGA', 'LET'];
                // tour.type이 'KLPGA'이거나 tour.TourCategory가 여성 카테고리 중 하나인지 확인
                isGenderMatch = tour.type === 'KLPGA' || femaleCategories.includes(tour.TourCategory);
            }
            return isGenderMatch;
        });
    }, [tourList, currentYear, selectedGender]); // 의존성 배열에 추가

    // 단기/장기 계약 버튼 활성화 여부
    // filteredTourList가 비어있으면 단기/장기 계약은 불가능
    const isShortLongContractDisabled = filteredTourList.length === 0;
    //|| selectedTourIds.length === 0 이거 나중에 추가해야 한다.

    // 선택된 계약 유형 핸들러
    const handleContractTypeSelect = (type) => {
        // 단기/장기 계약이 비활성화 상태이면 함수 실행 중단
        if ((type === 'short' || type === 'long') && isShortLongContractDisabled) {
            return;
        }
        setSelectedContractType(type);
        if (type !== 'period') {
            setSelectedPeriodTypes([]);
        }
    };

    // 기간 유형 선택 핸들러 (기존과 동일)
    const handlePeriodTypeSelect = (type) => {
        if (type === 'first-half' && isFirstHalfPeriodOver) {
            return;
        }

        setSelectedPeriodTypes(prevTypes => {
            if (prevTypes.includes(type)) {
                return prevTypes.filter(t => t !== type);
            } else {
                return [...prevTypes, type];
            }
        });
    };

    const handleTourSelectionToggle = (tourId) => {
        setSelectedTourIds(prev => {
            if (selectOnlyOneTour) { // 단일 선택 모드인 경우
                return prev.includes(tourId) ? [] : [tourId];
            } else { // 다중 선택 모드인 경우
                return prev.includes(tourId) ? prev.filter(id => id !== tourId) : [...prev, tourId];
            }
        });
    };

    const isNextButtonDisabled = useMemo(() => {
    // 1. 어떤 계약 유형도 선택되지 않았다면 비활성화
        if (!selectedContractType) {
            return true;
        }

        // 2. 계약 유형에 따라 활성화 조건 확인
        if (selectedContractType === 'period') {
            // 기간 계약: 선택된 기간(상반기/하반기)이 하나라도 있어야 활성화
            // selectedPeriodTypes.length === 0 이면 true (비활성화)를 반환합니다.
            return selectedPeriodTypes.length === 0;
        } else { // 'short' 또는 'long' 계약
            // 대회별 계약: filteredTourList가 비어있거나, 선택된 투어가 없으면 비활성화
            return;
        }
    }, [selectedContractType, selectedPeriodTypes, selectedTourIds, filteredTourList]);

    return (
        <div className="User-Selection-Container">
            {selectedTourIds.length === 0 && !isShortLongContractDisabled && (
                <div className='warning-message-container'>
                    <div className='warning-message'>
                        <div>출전 대회 미설정 상태에요. 대회별 계약을 원하시면 출전 대회를 설정해주세요.</div>
                    </div>
                    <div className='selection-button'>설정하기</div>
                </div>
            )}
            {filteredTourList.length === 0 && (
                <div className='empty-warning-message'>
                    <div>현재 참여 가능한 대회 일정이 공개되지 않았어요. 기간계약만 가능해요!</div>
                </div>
            )}

            <div className='Contract-Type-Message'>계약 유형</div>
            <div className="Contract-Type">
                {/* 단기계약 */}
                <div
                    className={`short ${selectedContractType === 'short' ? 'contract-type-active' : ''} ${isShortLongContractDisabled ? 'disabled' : ''}`}
                    onClick={() => handleContractTypeSelect('short')}
                >
                    <div>단기계약</div>
                    <div>1개 대회</div>
                </div>
                {/* 장기 계약 */}
                <div
                    className={`long ${selectedContractType === 'long' ? 'contract-type-active' : ''} ${isShortLongContractDisabled ? 'disabled' : ''}`}
                    onClick={() => handleContractTypeSelect('long')}
                >
                    <div>장기 계약</div>
                    <div>2개 이상 대회</div>
                </div>
                {/* 기간계약 */}
                <div
                    className={`period ${selectedContractType === 'period' ? 'contract-type-active' : ''}`}
                    onClick={() => handleContractTypeSelect('period')}
                >
                    <div>기간계약</div>
                    <div>상반기/하반기</div>
                </div>
            </div>
            {selectedContractType === 'period' && (
                <div className="Period-Contract-Type">
                    <div className='Period-Type-Message'>기간계약 세부</div>
                    <div className="Target-Period">
                        <div
                            className={`first-half ${selectedPeriodTypes.includes('first-half') ? 'period-type-active' : ''} ${isFirstHalfPeriodOver ? 'disabled' : ''}`}
                            onClick={() => handlePeriodTypeSelect('first-half')}
                        >
                            <svg className='first-half-period-check-image' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.6875 8C0.6875 3.96142 3.96142 0.6875 8 0.6875C12.0386 0.6875 15.3125 3.96142 15.3125 8C15.3125 12.0386 12.0386 15.3125 8 15.3125C3.96142 15.3125 0.6875 12.0386 0.6875 8ZM10.7077 6.63945C10.8883 6.38665 10.8297 6.03534 10.5769 5.85477C10.3242 5.67421 9.97284 5.73276 9.79227 5.98555L7.36572 9.38273L6.14775 8.16475C5.92808 7.94508 5.57192 7.94508 5.35225 8.16475C5.13258 8.38442 5.13258 8.74058 5.35225 8.96025L7.03975 10.6477C7.15667 10.7647 7.31911 10.8242 7.4839 10.8106C7.64868 10.7969 7.79912 10.7115 7.89523 10.5769L10.7077 6.63945Z" fill="#C9C9C9"/>
                            </svg>
                            {currentYear} 상반기
                        </div>
                        <div
                            className={`last-half ${selectedPeriodTypes.includes('last-half') ? 'period-type-active' : ''}`}
                            onClick={() => handlePeriodTypeSelect('last-half')}
                        >
                            <svg className='last-half-period-check-image' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd" clip-rule="evenodd" d="M0.6875 8C0.6875 3.96142 3.96142 0.6875 8 0.6875C12.0386 0.6875 15.3125 3.96142 15.3125 8C15.3125 12.0386 12.0386 15.3125 8 15.3125C3.96142 15.3125 0.6875 12.0386 0.6875 8ZM10.7077 6.63945C10.8883 6.38665 10.8297 6.03534 10.5769 5.85477C10.3242 5.67421 9.97284 5.73276 9.79227 5.98555L7.36572 9.38273L6.14775 8.16475C5.92808 7.94508 5.57192 7.94508 5.35225 8.16475C5.13258 8.38442 5.13258 8.74058 5.35225 8.96025L7.03975 10.6477C7.15667 10.7647 7.31911 10.8242 7.4839 10.8106C7.64868 10.7969 7.79912 10.7115 7.89523 10.5769L10.7077 6.63945Z" fill="currentColor"/>
                            </svg>
                            {currentYear} 하반기
                        </div>
                    </div>
                </div>
            )}
            <Link
                to={nextPath}
                state={{
                    ContractType: selectedContractType,
                    PeriodType: selectedPeriodTypes,
                }}
                onClick={(e) => {
                    if (isNextButtonDisabled) {
                        e.preventDefault();
                    }
                }}
            >
                <div className={`next ${isNextButtonDisabled ? 'next-button-disabled' : ''}`}>다음</div>
            </Link>
        </div>
    );
};