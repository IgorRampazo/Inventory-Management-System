import styled from 'styled-components';

export const Container = styled.div`
   min-height: 100vh;
   background: #f5f5f5;
   display: flex;
   flex-direction: column;
`;

export const Content = styled.div`
   padding: 20px;
   display: grid;
   grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
   gap: 20px;
`;
