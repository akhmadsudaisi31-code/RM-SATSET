import React from 'react';

const UsersIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-2.253a9.527 9.527 0 0 0-1.242-1.245M12 11.25a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM12 11.25a3 3 0 0 0-6 0M12 11.25a3 3 0 0 1 6 0M12 11.25a3 3 0 0 0 6 0m-6 3.75a3.375 3.375 0 0 0-3.375-3.375h-1.5a3.375 3.375 0 0 0-3.375 3.375M9 15l.5 1.5m.5-1.5-1.5.5m0 0l1.5-5.5m-1.5 5.5-1.5-5.5m3 10.5a9.375 9.375 0 0 1-4.121-2.253 9.527 9.527 0 0 1-1.242-1.245" />
    </svg>
);

export default UsersIcon;
