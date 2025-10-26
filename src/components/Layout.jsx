// import React from 'react';
// import { useLocation, Link } from 'react-router-dom';
// import Navbar from './Navbar';

// const Breadcrumbs = () => {
//   const location = useLocation();
//   const pathnames = location.pathname.split('/').filter((x) => x);

//   // Helper function to format breadcrumb labels
//   const formatBreadcrumb = (name) => {
//     // Handle special cases
//     if (name.includes('-')) {
//       return name.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
//     }
//     // Remove any URL parameters
//     const cleanName = name.split(':')[0];
//     // Capitalize first letter
//     return cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
//   };

//   return (
//     <nav className="text-sm text-gray-500 mb-4">
//       <ol className="list-none p-0 inline-flex flex-wrap gap-1">
//         <li className="flex items-center">
//           <Link to="/" className="hover:text-indigo-600 font-medium">Home</Link>
//         </li>
//         {/* {pathnames.map((name, index) => {
//           const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
//           const isLast = index === pathnames.length - 1;
          
//           // Skip rendering numeric IDs in breadcrumb
//           if (!isNaN(name)) return null;
          
//           // Format the breadcrumb label
//           const label = formatBreadcrumb(name);

//           return (
//             <li key={name} className="flex items-center">
//               <span className="mx-2">/</span>
//               {isLast ? (
//                 <span className="text-indigo-600 font-medium">{label}</span>
//               ) : (
//                 <Link to={routeTo} className="hover:text-indigo-600">{label}</Link>
//               )}
//             </li>
//           );
//         })} */}
//       </ol>
//     </nav>
//   );
// };

// const Layout = ({ children }) => {
//   const location = useLocation();
//   const showBreadcrumbs = location.pathname !== '/';
//   const isHome = location.pathname === '/';

//   return (
//     <div className="min-h-screen w-full bg-gray-50 flex flex-col">
//       <Navbar />

//       {isHome ? (
//         <main className="w-full flex-1">{children}</main>
//       ) : (
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 flex-1">
//           {showBreadcrumbs && <Breadcrumbs />}
//           <main className="py-6">{children}</main>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Layout;
