import styled from 'styled-components';

export const Container = styled.header`
   max-width: 100%;
   height: 70px;
   background: #1e1e1e;
   display: flex;
   align-items: center;
   justify-content: space-between;
   padding: 0 30px;
   box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`;

export const Logo = styled.div`
   cursor: pointer;

   h1
   {
      color: #ffffff;
      font-size: 20px;
      font-weight: bold;
      margin: 0;
   }
`;

export const Nav = styled.nav`
   display: flex;
   gap: 15px;

   button {
      background: transparent;
      border: none;
      color: #ffffff;
      font-size: 14px;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 4px;
      transition: background 0.3s;

      &:hover {
         background: rgba(255, 255, 255, 0.15);
      }
   }
`;