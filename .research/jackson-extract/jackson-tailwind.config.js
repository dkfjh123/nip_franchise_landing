/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
    colors: {
        primary: {
            '50': 'hsl(0, 100%, 97%)',
            '100': 'hsl(0, 100%, 94%)',
            '200': 'hsl(0, 100%, 86%)',
            '300': 'hsl(0, 100%, 76%)',
            '400': 'hsl(0, 100%, 64%)',
            '500': 'hsl(0, 100%, 50%)',
            '600': 'hsl(0, 100%, 40%)',
            '700': 'hsl(0, 100%, 32%)',
            '800': 'hsl(0, 100%, 24%)',
            '900': 'hsl(0, 100%, 16%)',
            '950': 'hsl(0, 100%, 10%)',
            DEFAULT: '#960000'
        },
        secondary: {
            '50': 'hsl(43, 100%, 97%)',
            '100': 'hsl(43, 100%, 94%)',
            '200': 'hsl(43, 100%, 86%)',
            '300': 'hsl(43, 100%, 76%)',
            '400': 'hsl(43, 100%, 64%)',
            '500': 'hsl(43, 100%, 50%)',
            '600': 'hsl(43, 100%, 40%)',
            '700': 'hsl(43, 100%, 32%)',
            '800': 'hsl(43, 100%, 24%)',
            '900': 'hsl(43, 100%, 16%)',
            '950': 'hsl(43, 100%, 10%)',
            DEFAULT: '#fbb300'
        },
        accent: {
            '50': 'hsl(351, 92%, 97%)',
            '100': 'hsl(351, 92%, 94%)',
            '200': 'hsl(351, 92%, 86%)',
            '300': 'hsl(351, 92%, 76%)',
            '400': 'hsl(351, 92%, 64%)',
            '500': 'hsl(351, 92%, 50%)',
            '600': 'hsl(351, 92%, 40%)',
            '700': 'hsl(351, 92%, 32%)',
            '800': 'hsl(351, 92%, 24%)',
            '900': 'hsl(351, 92%, 16%)',
            '950': 'hsl(351, 92%, 10%)',
            DEFAULT: '#ea0a2a'
        },
        'neutral-50': '#121212',
        'neutral-100': '#000000',
        'neutral-200': '#ffffff',
        'neutral-300': '#333333',
        'neutral-400': '#666666',
        'neutral-500': '#dfdfdf',
        'neutral-600': '#d4d4d4',
        'neutral-700': '#212121',
        'neutral-800': '#7f7f7f',
        'neutral-900': '#8a8a8a',
        background: '#ffffff',
        foreground: '#000000'
    },
    fontFamily: {
        sans: [
            'Pretendard',
            'sans-serif'
        ],
        heading: [
            'aktiv-grotesk',
            'sans-serif'
        ],
        body: [
            'SUIT',
            'sans-serif'
        ]
    },
    fontSize: {
        '18': [
            '18px',
            {
                lineHeight: 'normal'
            }
        ],
        '30': [
            '30px',
            {
                lineHeight: 'normal'
            }
        ],
        '105.6': [
            '105.6px',
            {
                lineHeight: 'normal'
            }
        ],
        '74.8': [
            '74.8px',
            {
                lineHeight: 'normal'
            }
        ],
        '70.4': [
            '70.4px',
            {
                lineHeight: 'normal'
            }
        ],
        '57.2': [
            '57.2px',
            {
                lineHeight: 'normal'
            }
        ],
        '52.8': [
            '52.8px',
            {
                lineHeight: '66px'
            }
        ],
        '48.4': [
            '48.4px',
            {
                lineHeight: '72.6px'
            }
        ],
        '35.2': [
            '35.2px',
            {
                lineHeight: '44px'
            }
        ],
        '26.4': [
            '26.4px',
            {
                lineHeight: 'normal'
            }
        ],
        '24.64': [
            '24.64px',
            {
                lineHeight: 'normal'
            }
        ],
        '22.88': [
            '22.88px',
            {
                lineHeight: '34.32px'
            }
        ],
        '21.12': [
            '21.12px',
            {
                lineHeight: 'normal'
            }
        ],
        '19.36': [
            '19.36px',
            {
                lineHeight: 'normal'
            }
        ],
        '17.6': [
            '17.6px',
            {
                lineHeight: 'normal'
            }
        ]
    },
    spacing: {
        '0': '2px',
        '1': '26px',
        '2': '30px',
        '3': '49px',
        '4': '62px',
        '5': '67px',
        '6': '79px',
        '7': '83px',
        '8': '97px',
        '9': '106px',
        '10': '115px',
        '11': '123px',
        '12': '132px',
        '13': '140px',
        '14': '146px',
        '15': '157px',
        '16': '163px',
        '17': '174px',
        '18': '189px',
        '19': '240px',
        '20': '431px'
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        xl: '20px',
        full: '50px'
    },
    boxShadow: {
        sm: 'rgba(0, 0, 0, 0.3) 0px 1px 3px 0px'
    },
    transitionDuration: {
        '300': '0.3s',
        '400': '0.4s',
        '600': '0.6s',
        '700': '0.7s'
    },
    transitionTimingFunction: {
        default: 'ease'
    },
    container: {
        center: true,
        padding: '0px'
    },
    maxWidth: {
        container: '100%'
    }
},
  },
};
