/*
함수 사용법
import { useNavigate } from 'react-router-dom';
import { navigateWithSession } from '../utils/navigateWithSession';

function HomePage() {
  const navigate = useNavigate();

  const handleClick = () => {
    const userInfo = { name: '태현', level: 'gold' };
    // 이 함수 호출할때 삽입할 인자 설명하겠습니다. 원하는 페이지로 이동해서도 정보를 저장해가야할때 주로 사용되어요
    //첫번째 인자 (navigate): 변경 X, const navigate = useNavigate() 선언후 넣어줄것
    //세번째 인자(sessionData): 해당 페이지로 이동해서도 중요한 정보를 담고있는 객체
    //두번째 인자('sessionData'): 그 객체를 키로써 문자열로 바꿔 전달하기 위해 작은따옴표 꼭 붙이기
    //마지막 인자(path): 이동할 경로
    navigateWithSession(navigate, 'sessionData', sessionData, '/profile');
  };

  return <button onClick={handleClick}>내 프로필로 이동</button>;
}
*/
export function navigateWithSession(navigate, key, value, path) {
	sessionStorage.setItem(key, JSON.stringify(value))
	navigate(path)
}
