import { createGlobalStyle } from 'styled-components';
import instagramFont from '@/assets/fonts/Instagram Sans Bold.otf';
import linkedinFont from '@/assets/fonts/Avenir Black.ttf';

export const GlobalFonts = createGlobalStyle`
  @font-face {
    font-family: 'Instagram Sans';
    src: url(${instagramFont}) format('opentype');
    font-weight: normal;
    font-style: normal;
  }
  @font-face {
    font-family: 'Linkedin Sans';
    src: url(${linkedinFont}) format('opentype');
    font-weight: normal;
    font-style: normal;
  }
`;