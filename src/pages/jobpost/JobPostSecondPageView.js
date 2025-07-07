import React, { useState } from 'react';
import { TourSection } from '../../components/TourSection';
import { useLocation } from 'react-router-dom';

export const JobPostSecondPageView = ({ API_ENDPOINT, ...props }) => {
    const [noToursForSelectedGender, setNoToursForSelectedGender] = useState(false);
    const [toursCheckedByChild, setToursCheckedByChild] = useState([]);
    const servedData = useLocation();
    const { ContractType, PeriodType } = servedData.state;

    const handleSelectedToursFromChild = (selectedIds) => {
        setToursCheckedByChild(selectedIds);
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
                    />
                    <div className='next-select-buttons'>
                        <div>이전</div>
                        <div>다음</div>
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
                    />
                    <div className='next-select-buttons'>
                        <div>이전</div>
                        <div>다음</div>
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
                    />
                    <div className='next-select-buttons'>
                        <div>다음에 할게요</div>
                        <div>다음</div>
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
        </div>
    );
};