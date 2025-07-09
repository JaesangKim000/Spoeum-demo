import React, { useState, useEffect } from 'react';
import { TourSection } from '../../components/TourSection';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const JobPostSecondPageView = ({ API_ENDPOINT, ...props }) => {

    const BetterMatchingModal = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-title">잠깐만요! 더 나은 매칭을 위해</div>
                <div className="modal-message">
                    대회를 지금 지정하면 지원자가 내 일정을<br/>
                    정확히 알고 지원할 수 있어 매칭 확률이 훨씬 높아져요.
                </div>
                <div className="modal-buttons">
                    <Link
                    to="/" 
                    className="modal-button secondary" 
                    state={{
                        ContractType: ContractType,
                        PeriodType: PeriodType,
                        CheckedTour: []
                    }}
                    onClick={onClose}>
                        <div>다음에</div>
                    </Link>
                    <button className="modal-button primary" onClick={onConfirm}>
                        대회 선택하기
                    </button>
                </div>
            </div>
        </div>
    );
    };

    const [noToursForSelectedGender, setNoToursForSelectedGender] = useState(false);
    const [toursCheckedByChild, setToursCheckedByChild] = useState([]);
    const ContractType = sessionStorage.getItem("JobPostContractType");
    const PeriodType = sessionStorage.getItem("JobPostPeriodType")
    const currentYear = JSON.parse(sessionStorage.getItem("JobPostCurrentYear"))

    const [isNextButtonDisabled, setIsNextButtonDisabled] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setIsNextButtonDisabled(toursCheckedByChild.length === 0);
        sessionStorage.setItem("JobPostSelectedTours", JSON.stringify(toursCheckedByChild))
    }, [toursCheckedByChild]);

    const handleSelectedToursFromChild = (selectedIds) => {
        setToursCheckedByChild(selectedIds);
    };

    const handleLaterButtonClick = (e) => {
        e.preventDefault(); // 기본 Link 동작 방지 (페이지 이동 막기)
        setIsModalOpen(true); // 모달 열기
    };

    const handleModalClose = () => {
        setIsModalOpen(false); // 모달 닫기
        navigate('/'); // 메인 페이지 또는 다른 원하는 페이지로 이동
    };

    // 모달에서 "대회 선택하기" 버튼 클릭 시 (지금 페이지에 머무르거나 특정 동작 수행)
    const handleModalConfirm = () => {
        setIsModalOpen(false);
    };

    const handleNoToursAvailable = (isNoTours) => {
        setNoToursForSelectedGender(isNoTours);
    };

    const renderTourSection = () => {
        if(ContractType === 'short') {
            return (
                <div className='body'>
                    <TourSection
                    API_ENDPOINT={API_ENDPOINT}
                    TourCount={false}
                    selectOnlyOne={true}
                    onSelectedToursChange={handleSelectedToursFromChild}
                    onNoToursAvailable={handleNoToursAvailable}
                    year={currentYear}
                    />
                    <div className='next-select-buttons'>
                        <Link
                            to='/test/JobPostFirstPageView'
                        >
                            <div className='before'>이전</div>
                        </Link>
                        <Link
                            to='/'
                            state={{
                                ContractType: ContractType,
                                PeriodType: PeriodType,
                                CheckedTour: toursCheckedByChild
                            }}
                            onClick={(e) => isNextButtonDisabled && e.preventDefault()}
                        >
                            <div className={isNextButtonDisabled ? 'next disabled-link' : 'next'}>다음</div>
                        </Link>
                    </div>
                </div>
            )
        } else if (ContractType === 'long') {
            return (
                <div className='body'>
                    <TourSection
                    API_ENDPOINT={API_ENDPOINT}
                    TourCount={true}
                    selectOnlyOne={false}
                    onSelectedToursChange={handleSelectedToursFromChild}
                    onNoToursAvailable={handleNoToursAvailable}
                    year={currentYear}
                    />
                    <div className='next-select-buttons'>
                        <Link
                            to='/test/JobPostFirstPageView'
                        >
                            <div className='before'>이전</div>
                        </Link>
                        <Link
                            to='/'
                            state={{
                                ContractType: ContractType,
                                PeriodType: PeriodType,
                                CheckedTour: toursCheckedByChild
                            }}
                            onClick={(e) => isNextButtonDisabled && e.preventDefault()} 
                        >
                            <div className={isNextButtonDisabled ? 'next disabled-link' : 'next'}>다음</div>
                        </Link>
                    </div>
                </div>
            )
        } else if (ContractType === 'period') {
            return (
                <div className='body'>
                    <TourSection
                    API_ENDPOINT={API_ENDPOINT}
                    TourCount={true}
                    selectOnlyOne={false}
                    onSelectedToursChange={handleSelectedToursFromChild}
                    onNoToursAvailable={handleNoToursAvailable}
                    year={currentYear}
                    />
                    <div className='next-select-buttons'>
                        <Link
                            to='/'
                            onClick={handleLaterButtonClick}
                        >
                            <div className='skip'>다음에 할게요</div>
                        </Link>
                        <Link
                            to='/'
                            state={{
                                ContractType: ContractType,
                                PeriodType: PeriodType,
                                CheckedTour: toursCheckedByChild
                            }}
                            onClick={(e) => isNextButtonDisabled && e.preventDefault()}
                        >
                            <div className={isNextButtonDisabled ? 'next disabled-link' : 'next'}>다음</div>
                        </Link>
                    </div>
                </div>
            )
        }
    };

    return (
        <div className="job-post-second-page-container">
            <div className='title'>공고 작성</div>
            <div className='progress-bar'></div>
            {renderTourSection()}
            <BetterMatchingModal
                isOpen={isModalOpen}
                onClose={handleModalClose}
                onConfirm={handleModalConfirm}
            />
        </div>
    );
};