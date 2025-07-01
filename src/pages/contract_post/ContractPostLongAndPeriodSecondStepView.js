import React from 'react';
import { TourSection } from '../../components/TourSection';

export const ContractPostLongAndPeriodSecondStepView = ({ API_ENDPOINT, ...props }) => {
    return (
        <div className='contract-post-long-second-step-container'>
            <div className='title'>공고작성</div>
            <div className='progress-bar'></div>
            <TourSection
                API_ENDPOINT={API_ENDPOINT}
				TourCount={true}
                selectOnlyOne={false}
            />
            <div className='select-next'>
                <div>이전</div>
                <div>다음</div>
            </div>
        </div>
    )
}