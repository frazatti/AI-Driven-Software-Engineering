
import React from 'react';

interface IconProps {
    size?: number;
    className?: string;
}

export const Trophy: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className}>
        <path d="M240,88H212.42A48.15,48.15,0,0,0,216,64a48,48,0,0,0-96,0,48.15,48.15,0,0,0,3.58,24H48a24,24,0,0,0-24,24V200a8,8,0,0,0,8,8H40v16a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V208h8a8,8,0,0,0,8-8V112A24,24,0,0,0,240,88ZM128,40a32,32,0,0,1,32,32H96A32,32,0,0,1,128,40ZM40,104a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8v8H40Zm168,96H48V128H216v72Z"></path>
    </svg>
);

export const GameController: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className}>
        <path d="M218.39,58.42a8,8,0,0,0-8.8,3.17L189.2,96H152V80a8,8,0,0,0-8-8H112a8,8,0,0,0-8,8v16H66.8L46.41,61.59a8,8,0,0,0-12,5.62L24,128l10.43,60.79a8,8,0,0,0,12,5.62L66.8,160H104v16a8,8,0,0,0,8,8h32a8,8,0,0,0,8-8V160h37.2l20.38,34.41a8,8,0,0,0,8.8,3.17A8,8,0,0,0,224,192V64A8,8,0,0,0,218.39,58.42ZM208,178.79l-19.34-32.6a8,8,0,0,0-6.83-3.19H144a8,8,0,0,0-8,8v40a8,8,0,0,0-8,8H120a8,8,0,0,0-8-8V152a8,8,0,0,0-8-8H68.17a8,8,0,0,0-6.83,3.19L41.2,178.79,32.84,128,41.2,77.21,61.34,112a8,8,0,0,0,6.83,4H104a8,8,0,0,0,8-8V72a8,8,0,0,0,8-8h16a8,8,0,0,0,8,8v40a8,8,0,0,0,8,8h37.17a8,8,0,0,0,6.83-4L214.8,77.21,223.16,128Z"></path>
    </svg>
);

export const Calendar: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className}>
        <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V80H40V56ZM40,200V96H216V200Z"></path>
    </svg>
);

export const Sparkle: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className}>
        <path d="M224,128a32,32,0,0,1-32,32,100.83,100.83,0,0,0-44,44,32,32,0,0,1-64,0,100.83,100.83,0,0,0-44-44,32,32,0,0,1,0-64,100.83,100.83,0,0,0,44-44,32,32,0,0,1,64,0,100.83,100.83,0,0,0,44,44A32,32,0,0,1,224,128Z"></path>
    </svg>
);

export const CalendarPlus: React.FC<IconProps> = ({ size = 24, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className}>
        <path d="M216,40H184V24a8,8,0,0,0-16,0V40H88V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V80H40V56ZM40,200V96H216l.06,104ZM152,144H136v-16a8,8,0,0,0-16,0v16H104a8,8,0,0,0,0,16h16v16a8,8,0,0,0,16,0v-16h16a8,8,0,0,0,0-16Z"></path>
    </svg>
);
