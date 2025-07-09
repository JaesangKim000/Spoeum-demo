import React, { useState } from 'react';
import { UserSelectionContainer } from '../../components/contract/UserSelectionContainer';

export const JobPostFirstPageView = ({ API_ENDPOINT, ...props }) => {
    return (
        <div className="Job-Post-First-Page-Container">
            <div className='title'>공고 작성</div>
            <div className='progress-bar'></div>
            <UserSelectionContainer 
            API_ENDPOINT={API_ENDPOINT} 
            nextPath={'/test/JobPostSecondPageView'}
            nextPath_no_checked_tour={'/test/JobPostSecondPageView'}
            />
        </div>
    );
};