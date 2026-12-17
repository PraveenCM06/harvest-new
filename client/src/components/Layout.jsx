// import { useEffect, useRef, useState } from "react";
// import { Link, Navlink, Outlet, useLocation, useNavigation } from 'react-router-dom';
// import { useAuth } from '../auth/useAuth';
// import { useT } from '../i18n/useT';

// const NAV = {
//     mill: [
//         ['/mill', 'Dashboard', 'home', true],
//          ['/mill/requests', 'verfication requests', 'list'],
//            ['/mill/agents', ' Field Agents', 'users'],
//           ['/mill/plans', 'Harvest plan', 'calendar'],
//             ['/mill/weighbridge', 'scale'],   
//         ],
//         agent: [['/agent', 'My farms', 'list', true]],
//         farmer:[
//             ['/farmer', 'navFarms, 'home', true]
//                  ['/farmer/requests', 'navRequest', 'plus'],
//                      ['/farmer/profile', 'navFarms, 'user'],
//         ],
// };

// const ROLE_LABEL = { mill: 'factory', agent: 'Field agent', farmer: 'Farmer'};

// function useNavLabel(role){
//     const { t } = useT();
//     return(text) => (role === 'farmer' ? t(text) : text);
//     }

// function useRoutefocus(mainRef,items,label) {
//     const { pathname } = useLocation();
//     const first = useRef(true);
//     useEffect(() => {
//         const match = [...items].sort((a, b) => b[0].length - a[0].length).find(([to]) => pathname === to ||pathname.startsWith(`${to}/`));
//         document.title = match ? `${label([1])} CaneLink` : 'CaneLink';

//         if (first.current) {
//             (first.current){
//                 first.current = false;
//                 return;
//             }
//             mainRef.current?.focus();
//         },[Pathname]); 
//     }

//         function SkipLink() {
//             return (
//                 <a className="skip-link" href="#main">
//                     Skip to main content
//                 </a>
//             );
//         }



//         function Deskshell ({ user, signOut }) {
//             const items = NAV [user.role] || [];
//             const label = useNavLabel(user.role);
//             const mainRef = useRef(null);
//         }
//                      {
//                     constructor(parameters) {
                        
//                     }
//                 }
//             )
//         }
//     }
