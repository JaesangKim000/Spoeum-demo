import React from 'react';
import { TourSection } from '../../components/TourSection';

export const ContractPostShortSecondStepView = ({ API_ENDPOINT, ...props }) => {
    return (
        <div className='contract-post-short-second-step-container'>
            <div className='title'>공고작성</div>
            <div className='progress-bar'></div>
            <TourSection
                API_ENDPOINT={API_ENDPOINT}
				TourCount={false}
                selectOnlyOne={true}
            />
            <div className='select-next'>
                <div>이전</div>
                <div>다음</div>
            </div>
        </div>
    )
}