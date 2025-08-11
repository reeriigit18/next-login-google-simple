// import React, { createContext, useState, useContext } from 'react';

// // Create context for sidebar state management
// const SidebarContext = createContext({
//   openDashboard: false,
//   setOpenDashboard: (state: boolean) => {},
// });

// export const useSidebar = () => useContext(SidebarContext);

// export const SidebarProvider: React.FC = ({ children }) => {
//   const [openDashboard, setOpenDashboard] = useState(false);

//   return (
//     <SidebarContext.Provider value={{ openDashboard, setOpenDashboard }}>
//       {children}
//     </SidebarContext.Provider>
//   );
// };
