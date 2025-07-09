import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useAuthStatus } from '../../utils';
import { Link, useNavigate } from 'react-router-dom';

const TourRegion = {
    DOMESTIC: 'DOMESTIC',
    INTERNATIONAL: 'INTERNATIONAL',
};

const Gender = {
    MALE: 'MALE',
    FEMALE: 'FEMESSL',
};

export const UserSelectionContainer = ({ API_ENDPOINT, nextPath, nextPath_no_checked_tour }) => {
    const navigate = useNavigate();

    const currentDate = new Date();
    let currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;
    const currentDay = currentDate.getDate();

    const isEndOfCurrentYear = (currentMonth === 12 && currentDay === 31);
    if (isEndOfCurrentYear) {
        currentYear += 1;
    }

    const isFirstHalfPeriodOptionDisabled = useMemo(() => {
        if (currentDate.getFullYear() < currentYear) {
            return false;
        } else if (currentDate.getFullYear() === currentYear) {
            return currentMonth > 6 || (currentMonth === 6 && currentDay > 30);
        }
        return false;
    }, [currentDate, currentYear, currentMonth, currentDay]);

    const [tourList, setTourList] = useState([]);
    const [selectedTourIds, setSelectedTourIds] = useState([]);
    const [selectedGender, setSelectedGender] = useState(null);

    const [selectedContractType, setSelectedContractType] = useState(null);
    const [selectedPeriodTypes, setSelectedPeriodTypes] = useState([]);
    
    const [isLoadingData, setIsLoadingData] = useState(true); 

    const [auth, onChangeAuthStatus] = useAuthStatus();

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
            });
            return response.data.userSelectedTour;
        } catch (error) {
            console.error("선택목록을 가져오는 중 오류가 발생하였습니다:", error);
            return [];
        }
    } 

    const getTourList = async () => {
        try {
            const response = await axios.get(`${API_ENDPOINT}/admin/db-manage/tours`);
            setTourList(response.data);
        } catch (error) {
            console.error("대회 목록을 가져오는 중 오류 발생:", error);
        }
    };

    useEffect(() => {
        const fetchDataAndInitialize = async () => {
            setIsLoadingData(true);
            try {
                if (auth.user && auth.user.id) {
                    await sendPlayerType();
                    const tours = await getPlayerSelectedTour();
                    setSelectedTourIds(tours);
                }
                if (API_ENDPOINT) {
                    await getTourList();
                }
            } catch (error) {
                console.error("초기 데이터 로딩 중 오류 발생:", error);
            } finally {
                setIsLoadingData(false); 
            }
        };
        fetchDataAndInitialize();
    }, [API_ENDPOINT, auth.user?.id]); 

    const filteredTourList = useMemo(() => {
        return tourList.filter(tour => {
            const tourYear = new Date(tour.startedAt).getFullYear();
            if (tourYear !== currentYear) return false;

            let isGenderMatch = false;
            if (selectedGender === Gender.MALE) {
                const maleCategories = ['KPGA', 'ASIAN', 'DP', 'JGTO', 'PGA', 'KORNFERRY'];
                isGenderMatch = tour.type === 'KPGA' || maleCategories.includes(tour.TourCategory);
            } else if (selectedGender === Gender.FEMALE) {
                const femaleCategories = ['KLPGA', 'LPGA', 'JLPGA', 'LET'];
                isGenderMatch = tour.type === 'KLPGA' || femaleCategories.includes(tour.TourCategory);
            }
            return isGenderMatch;
        });
    }, [tourList, currentYear, selectedGender]);

    const isShortLongContractDisabled = useMemo(() => {

        if (isLoadingData) return true; 
        
        return filteredTourList.length === 0 || selectedTourIds.length === 0;
    }, [filteredTourList, selectedTourIds, isLoadingData]);

    useEffect(() => {
        if (!isLoadingData && selectedContractType === null) {
            if (!isShortLongContractDisabled) {
                setSelectedContractType('short');
                setSelectedPeriodTypes([]);
            } else { 
                setSelectedContractType('period');
                setSelectedPeriodTypes([]);
            }
        }
    }, [isLoadingData, isShortLongContractDisabled, selectedContractType]);

    useEffect(() => {
        sessionStorage.setItem("JobPostCurrentYear", currentYear);
        sessionStorage.setItem("JobPostContractType", selectedContractType);
        sessionStorage.setItem("JobPostPeriodType", JSON.stringify(selectedPeriodTypes));
        console.log(currentYear)
        console.log(selectedContractType)
        console.log(selectedPeriodTypes)
    }, [currentYear, selectedContractType, selectedPeriodTypes])
    
    const handleContractTypeSelect = (type) => {
        if (isLoadingData) return; 

        if ((type === 'short' || type === 'long') && isShortLongContractDisabled) {
            return;
        }
        setSelectedContractType(type);
        if (type !== 'period') {
            setSelectedPeriodTypes([]);
        }
    };

    const handlePeriodTypeSelect = (type) => {
        if (isLoadingData) return;

        if (type === 'first-half' && isFirstHalfPeriodOptionDisabled) {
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

    const isNextButtonDisabled = useMemo(() => {
        if (isLoadingData) return true;

        if (!selectedContractType) {
            return true;
        }

        if (selectedContractType === 'period') {
            return selectedPeriodTypes.length === 0;
        } else {
            return selectedTourIds.length === 0;
        }
    }, [selectedContractType, selectedPeriodTypes, selectedTourIds, isLoadingData]);

    if (isLoadingData) {
        return <div>데이터를 불러오는 중입니다. 잠시만 기다려 주세요...</div>; 
    }

    const handleNextClick = (e) => {
        if (isNextButtonDisabled) {
            e.preventDefault();
            return;
        }

        if (selectedTourIds.length === 0 && selectedContractType === 'period') {
            e.preventDefault();
            sessionStorage.setItem("JobPostSelectedTours", JSON.stringify([]))
            navigate(nextPath_no_checked_tour);
            return;
        }
    };

    return (
        <div className="User-Selection-Container">
            {selectedTourIds.length === 0 && filteredTourList.length !==0 && (
                <div className='warning-message-container'>
                    <div className='warning-message'>
                        <div>출전 대회 미설정 상태에요. 대회별 계약을 원하시면 출전 대회를 설정해주세요.</div>
                    </div>

                    <Link to="/" className='selection-button'>설정하기</Link> 
                </div>
            )}
            {filteredTourList.length === 0 && (
                <div className='empty-warning-message'>
                    <div>현재 참여 가능한 대회 일정이 공개되지 않았어요. 기간계약만 가능해요!</div>
                </div>
            )}

            <div className='Contract-Type-Message'>계약 유형</div>
            <div className="Contract-Type">
                <div
                    className={`short ${selectedContractType === 'short' ? 'contract-type-active' : ''} ${isShortLongContractDisabled ? 'disabled' : ''}`}
                    onClick={() => handleContractTypeSelect('short')}
                >
                    <div>단기계약</div>
                    <div>1개 대회</div>
                </div>
                <div
                    className={`long ${selectedContractType === 'long' ? 'contract-type-active' : ''} ${isShortLongContractDisabled ? 'disabled' : ''}`}
                    onClick={() => handleContractTypeSelect('long')}
                >
                    <div>장기 계약</div>
                    <div>2개 이상 대회</div>
                </div>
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
                            className={`first-half ${selectedPeriodTypes.includes('first-half') ? 'period-type-active' : ''} ${isFirstHalfPeriodOptionDisabled ? 'disabled' : ''}`}
                            onClick={() => handlePeriodTypeSelect('first-half')}
                        >
                            <svg className='first-half-period-check-image' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0.6875 8C0.6875 3.96142 3.96142 0.6875 8 0.6875C12.0386 0.6875 15.3125 3.96142 15.3125 8C15.3125 12.0386 12.0386 15.3125 8 15.3125C3.96142 15.3125 0.6875 12.0386 0.6875 8ZM10.7077 6.63945C10.8883 6.38665 10.8297 6.03534 10.5769 5.85477C10.3242 5.67421 9.97284 5.73276 9.79227 5.98555L7.36572 9.38273L6.14775 8.16475C5.92808 7.94508 5.57192 7.94508 5.35225 8.16475C5.13258 8.38442 5.13258 8.74058 5.35225 8.96025L7.03975 10.6477C7.15667 10.7647 7.31911 10.8242 7.4839 10.8106C7.64868 10.7969 7.79912 10.7115 7.89523 10.5769L10.7077 6.63945Z" fill="currentColor"/>
                            </svg>
                            {currentYear} 상반기
                        </div>
                        <div
                            className={`last-half ${selectedPeriodTypes.includes('last-half') ? 'period-type-active' : ''}`}
                            onClick={() => handlePeriodTypeSelect('last-half')}
                        >
                            <svg className='last-half-period-check-image' width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M0.6875 8C0.6875 3.96142 3.96142 0.6875 8 0.6875C12.0386 0.6875 15.3125 3.96142 15.3125 8C15.3125 12.0386 12.0386 15.3125 8 15.3125C3.96142 15.3125 0.6875 12.0386 0.6875 8ZM10.7077 6.63945C10.8883 6.38665 10.8297 6.03534 10.5769 5.85477C10.3242 5.67421 9.97284 5.73276 9.79227 5.98555L7.36572 9.38273L6.14775 8.16475C5.92808 7.94508 5.57192 7.94508 5.35225 8.16475C5.13258 8.38442 5.13258 8.74058 5.35225 8.96025L7.03975 10.6477C7.15667 10.7647 7.31911 10.8242 7.4839 10.8106C7.64868 10.7969 7.79912 10.7115 7.89523 10.5769L10.7077 6.63945Z" fill="currentColor"/>
                            </svg>
                            {currentYear} 하반기
                        </div>
                    </div>
                </div>
            )}
            <Link
                to={nextPath} 
                onClick={handleNextClick} 
            >
                <div className={`next ${isNextButtonDisabled ? 'next-button-disabled' : ''}`}>다음</div>
            </Link>
        </div>
    );
};