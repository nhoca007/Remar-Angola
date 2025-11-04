import React, { useState, useEffect } from 'react';
import { getSiteSettings } from '../api';

const DefaultLogoSVG: React.FC<{ className?: string, variant: 'color' | 'white' }> = ({ className, variant }) => (
    <svg 
      className={className} 
      viewBox="0 0 176 130" 
      xmlns="http://www.w3.org/2000/svg" 
      fill={variant === 'color' ? '#5E8F3C' : '#FFFFFF'}
    >
      <path d="M110.8,32.1c-4.4-0.1-8.3,2.5-10.2,6.3c-1.2-4.1-4.6-7-8.8-7.2c-5.2-0.2-9.6,3.8-10.3,8.9
        c-2.3-2.6-5.6-4.2-9.3-4.1c-6.1,0.2-11,5.1-11.2,11.2c-0.1,2.7,0.7,5.3,2.1,7.4c-2,1.3-3.6,3.3-4.4,5.7
        c-1.8,5.1,0.8,10.7,5.9,12.5c1.4,0.5,2.9,0.7,4.4,0.7c3.9,0,7.6-2,9.8-5.4c2.6,2.2,5.9,3.5,9.5,3.5c4.7,0,9-2.3,11.7-6.1
        c3.5,2.4,7.6,3.8,12,3.8c9.9,0,18.3-6.9,20-16.3c0.2-1.2,0.3-2.4,0.3-3.6c0-6.1-2.9-11.7-7.6-15.1
        C135.8,38.6,124,32.3,110.8,32.1z"/>
      <path d="M168.1,72.7c-3.5-3.1-7.8-4.8-12.3-4.8c-6.1,0-11.9,3-15.5,8c-0.2,0.3-0.4,0.6-0.6,0.9
        c-4.3-11.8-16.3-20.1-30-20.1c-12.2,0-22.9,6.7-28.3,16.5c-0.1,0.2-0.2,0.4-0.3,0.6c-1-1.3-2.5-2.2-4.1-2.2c-3,0-5.5,2.5-5.5,5.5
        c0,0.8,0.2,1.6,0.5,2.3c-2.9-0.1-5.6,1-7.7,3c-3.1,3-4.1,7.5-2.5,11.3c1.6,3.8,5.3,6.3,9.5,6.3c2.1,0,4.2-0.7,5.9-2
        c2.9,5,8.1,8.3,13.9,8.3c7.7,0,14.2-5.3,16.1-12.5c0.1-0.2,0.1-0.5,0.2-0.7c3.4,5.4,9.3,8.9,15.9,8.9c9.3,0,17.4-6.1,19.6-14.7
        C175.4,85.1,173.3,77.7,168.1,72.7z"/>
      <path d="M0,100.4h28.1v8.8H8.8v11.9H0V100.4z"/>
      <path d="M59.9,100.4H31.8v29.5h28.1v-8.8H40.6v-3.1h19.3v-8.8H40.6v-3.1h19.3V100.4z"/>
      <path d="M91.9,100.4H63.8v29.5h28.1v-8.8H72.6v-3.1h19.3v-8.8H72.6v-3.1h19.3V100.4z"/>
      <path d="M125.7,100.4l-9.1,29.5h-9.7l-9.1-29.5h9.4l4.4,15.8h0.2l4.4-15.8H125.7z"/>
      <path d="M140.2,121.1V100.4h8.8v20.7c0,5.4,3.1,8.6,8.8,8.6c5.7,0,8.8-3.3,8.8-8.6v-20.7h8.8v20.7
        c0,9.9-6.7,17.4-17.6,17.4C146.9,138.5,140.2,131,140.2,121.1z"/>
    </svg>
);

interface LogoProps {
    className?: string;
    variant?: 'color' | 'white';
}

const Logo: React.FC<LogoProps> = ({ className, variant = 'color' }) => {
    const [logoSrc, setLogoSrc] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const settings = getSiteSettings();
            if (settings.logo) {
                setLogoSrc(settings.logo);
            }
        } catch (error) {
            console.error("Failed to load site settings:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <div className={`h-10 w-auto ${className || ''} bg-gray-200 animate-pulse rounded`}></div>; // Placeholder
    }

    if (logoSrc) {
        const style = variant === 'white' ? { filter: 'brightness(0) invert(1)' } : {};
        return <img src={logoSrc} alt="Remar Logo" className={`h-10 w-auto ${className || ''}`} style={style} />;
    }
    
    return <DefaultLogoSVG className={`h-10 w-auto ${className || ''}`} variant={variant} />;
};

export default Logo;
