'use client';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

export default function About() {
  const { lang } = useSelector((state: RootState) => state.settings);

  return (
    <div>
      <h1>{lang === 'ko' ? '소개 페이지' : 'About Page'}</h1>
      <p>
        {lang === 'ko'
          ? '안녕하세요. 과제 수행합니다.'
          : 'Check that theme and language persist across page navigations.'}
      </p>
    </div>
  );
}
